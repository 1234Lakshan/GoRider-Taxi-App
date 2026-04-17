const { initializeApp } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');

initializeApp();
const db = getFirestore();

async function clearStuckRides() {
    console.log('Searching for stuck active rides...');

    // Find all active rides
    const ridesSnapshot = await db.collection('rides')
        .where('status', 'in', ['pending', 'accepted', 'arrived', 'in_progress'])
        .get();

    if (ridesSnapshot.empty) {
        console.log('No active rides found.');
        return;
    }

    console.log(`Found ${ridesSnapshot.size} active rides. Cancelling them...`);

    const batch = db.batch();
    let count = 0;

    ridesSnapshot.forEach(doc => {
        const rideRef = db.collection('rides').doc(doc.id);
        batch.update(rideRef, {
            status: 'cancelled',
            cancelledBy: 'admin_cleanup',
            cancellationReason: 'Stuck ride cleanup script',
            cancelledAt: new Date()
        });

        // Also reset any drivers associated with these rides
        const data = doc.data();
        if (data.driverId) {
            const driverRef = db.collection('drivers').doc(data.driverId);
            batch.update(driverRef, {
                isOnRide: false,
                currentRideId: null
            });
        }

        console.log(`- Cancelling ride ${doc.id} (Rider: ${data.riderName})`);
        count++;
    });

    await batch.commit();
    console.log(`Successfully cancelled ${count} stuck rides.`);
}

clearStuckRides().then(() => {
    console.log('Done');
    process.exit(0);
}).catch(err => {
    console.error('Error:', err);
    process.exit(1);
});

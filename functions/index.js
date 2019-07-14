// Load requires.
const functions = require('firebase-functions');
const admin = require('firebase-admin');

// Initialize Firebase app.
admin.initializeApp();

// Create function to be called once the /config/general node from Firestore is updated.
exports.christmasWarning = functions.firestore
    .document('config/general')
    .onUpdate((change, context) => {
        const newConfig = change.after.data();
        const appEnabled = newConfig.enabled;

        // Send notification if Christmas Bag is enabled (Christmas window).
        if (appEnabled === true) {

            // Message is going to be loaded through the app (all config from notification is inside it already), so it only takes the topic to post to.
            const notificationBody = {
                "notification": {},
                "data": {}
            };

            return admin.messaging().sendToTopic("ChristmasTimeTopic", notificationBody);
        }
    });
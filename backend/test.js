const accountSid = 'AC433d8a9fdc03939328c3d62ac1e4ce8a'; //process.env.TWILIO_ACCOUNT_SID;
const authToken = '00e5404dbb8b0a194002413f704f5af3'
const client = require('twilio')(accountSid, authToken);

client.messages
    .create({
                //from: 'whatsapp:+14155238886',
                from: 'whatsapp:+919289536559',
        contentSid: 'HXb5b62575e6e4ff6129ad7c8efe1f983e',
        contentVariables: '{"1":"12/1","2":"3pm"}',
        to: 'whatsapp:+917668490213'
    })
    .then(message => console.log(message.sid))
    .done();
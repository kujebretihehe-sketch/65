const VIN_VAL = 'WDB1680311J403789';
const API_KEY = '1991676ca8msh203ac5fc0f8a2d6p1e06e6jsna6b45554e6aa';
const HOST = 'vin-decoder19.p.rapidapi.com';

const PARAMS = ['VIN', 'id', 'vehicleId', 'vin_num', 'vinNum'];

async function diagnose() {
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': API_KEY,
            'x-rapidapi-host': HOST
        }
    };

    for (const param of PARAMS) {
        console.log(`Trying param: ${param} on root /...`);
        try {
            const res = await fetch(`https://${HOST}/?${param}=${VIN_VAL}`, options);
            const data = await res.json();
            console.log(`Response for ${param}:`, JSON.stringify(data).substring(0, 100));
            if (data && !data.message?.includes('not exist')) {
                console.log('\n[!!!] SUCCESS [!!!]');
                console.log('PARAM:', param);
                console.log('DATA:', JSON.stringify(data, null, 2));
                return;
            }
        } catch (err) {
            console.log(`Error for ${param}:`, err.message);
        }
    }
}

diagnose();

function fetchData() {
    return new Promise((resolve, reject) => {
        console.log("Loading dashboard....");
        setTimeout(() => {
            resolve("User data fetched.");
        }, 1000);
    });
}


function analytics() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Analytics data loaded.");
        }, 2000);
    });
}

function userActivity() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Activity Summery ready.");
        }, 1500);
    });
}

async function userSummery() {
    try {
        console.log("logged In....");
        const data = await fetchData();
        console.log(data);

        const analyticsData = analytics();
        const activity = userActivity();

        const promise = await Promise.all([analyticsData, activity]);
        console.log(promise);

        console.log("Dashboard is fully loaded");
    } catch (err) {
        console.log(err.message);
    }
}

userSummery();
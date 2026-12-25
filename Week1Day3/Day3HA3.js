function launchBrowser(browserName) {
    if (browserName === "Chrome") {
        console.log("It is a Chrome browser");
    }
    else {
        console.log("Different broser " + browserName);
    }
}

function runTests(testType) {
    switch (testType) {
        case "smoke":
            console.log("It is Smoke Testing");
            break;

        case "sanity":
            console.log("It is Sanity Testing");
             break;

        case "regression":
            console.log("It is Regression Testing")
             break;

        default:
            console.log("It is default(Smoke testing)")
             break;
    }

}

launchBrowser("Chrome");
runTests("sanity");

var TARGET_KEYS = [
    "deviceUniqueId",
    "deviceUniqueIdentifier",
    "uniqueDeviceIdentifier",
    "uniqueIdentifier"
];

var NEW_ID = "e80ee9ef-827f-4578-afcd-8d88ff5f2808";

var body = $request.body;

if (body) {
    try {
        var obj = JSON.parse(body);
        replaceIfExists(obj);
        body = JSON.stringify(obj);
    } catch (e) {}
}

$done({ headers: $request.headers, body: body });

function replaceIfExists(o) {
    if (typeof o !== "object" || o === null) return;

    if (Array.isArray(o)) {
        for (var i = 0; i < o.length; i++) {
            replaceIfExists(o[i]);
        }
        return;
    }

    for (var key in o) {
        // 只有匹配到这 4 个才改
        if (TARGET_KEYS.indexOf(key) !== -1) {
            o[key] = NEW_ID;
        } else {
            // 没匹配到，继续往下一层找，不新增
            replaceIfExists(o[key]);
        }
    }
}
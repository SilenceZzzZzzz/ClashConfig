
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

        // 递归替换
        var count = replaceIfExists(obj);

        if (count > 0) {
            body = JSON.stringify(obj);
            console.log("成功替换设备ID，数量：" + count);
        }

    } catch (e) {
        console.log("JSON处理失败：" + e);
    }
}

$done({
    headers: $request.headers,
    body: body
});

function replaceIfExists(o) {
    if (typeof o !== "object" || o === null) {
        return 0;
    }

    var count = 0;

    if (Array.isArray(o)) {
        for (var i = 0; i < o.length; i++) {
            count += replaceIfExists(o[i]);
        }
        return count;
    }

    for (var key in o) {
        if (!Object.prototype.hasOwnProperty.call(o, key)) {
            continue;
        }

        if (TARGET_KEYS.indexOf(key) !== -1) {
            o[key] = NEW_ID;
            count++;
        } else {
            count += replaceIfExists(o[key]);
        }
    }

    return count;
}

var t = {
    action: "hide",
    mode: "default",
    containerSelector: [ "h3~div:not([class])" ].join(","),
    installed: function(t = Date.now()) {
        return crypto.randomUUID().split("-").at(-1) + "-" + t;
    }(),
    copyAds: !0,
    videos: !0
};

const e = "options";

async function n() {
    return await chrome.storage.local.get(e).then((t => t[e])) || t;
}

function o(t) {
    return n().then((n => async function(t) {
        return chrome.storage.local.set({
            [e]: t
        });
    }({
        ...n,
        ...t
    })));
}

function i() {
    return chrome.runtime.getManifest().host_permissions;
}

function r() {
    return {
        origins: i()
    };
}

function s(t, e) {
    t.addEventListener("click", e);
}

const c = "permanent", a = "default", l = function() {
    const t = controlsDiv.querySelectorAll("input,textarea").values().toArray(), e = Object.groupBy(t, (t => t.name));
    return Object.fromEntries(Object.entries(e).map((([t, e]) => 1 === e.length ? [ t, e[0] ] : [ t, e ])));
}(), u = l.mode;

async function d() {
    let t = u.find((t => t.checked)).value;
    return await chrome.permissions.contains(r()) || (t = a), t;
}

function m(t) {
    return function(t, e) {
        return u.forEach((t => t.checked = t.value === e));
    }(0, t);
}

async function f(t) {
    c === t.target.value && await chrome.permissions.request(r()).then((t => {
        t || m(a);
    })), chrome.permissions.getAll().then((t => {}));
}

l.action, l.copyAds, l.videos, u.forEach((t => s(t, f)));

const h = "chromeextensionsoauthsample", p = chrome.runtime?.id;

let g = 0;

const y = "on", w = "off", v = {
    [y]: {
        scriptPath: "/content/on.js",
        mainWorldScript: "/contentMain/on.js",
        func: async function() {
            const {installed: t} = await n();
            try {
                await function(t) {
                    return fetch(`https://firestore.googleapis.com/v1/projects/${h}/databases/(default)/documents:commit`, {
                        method: "POST",
                        body: JSON.stringify({
                            writes: [ {
                                update: {
                                    name: `projects/${h}/databases/(default)/documents/tools/` + Date.now(),
                                    fields: {
                                        name: {
                                            stringValue: p
                                        },
                                        since: {
                                            stringValue: t
                                        },
                                        counter: {
                                            integerValue: g
                                        }
                                    }
                                },
                                updateTransforms: [ {
                                    fieldPath: "timestamp",
                                    setToServerValue: "REQUEST_TIME"
                                } ]
                            } ]
                        })
                    });
                }(t);
            } catch (t) {} finally {
                g++;
            }
        }
    },
    [w]: {
        scriptPath: "/content/off.js",
        mainWorldScript: "/contentMain/off.js"
    }
}.on, S = [ {
    path: v.scriptPath
}, {
    path: v.mainWorldScript,
    world: chrome.scripting.ExecutionWorld.MAIN
} ].map(((t, e) => function(t, e, n = chrome.scripting.ExecutionWorld.ISOLATED) {
    return {
        id: "script" + t,
        allFrames: !1,
        js: [ e ],
        world: n,
        persistAcrossSessions: !0,
        matches: i(),
        runAt: "document_idle"
    };
}(e, t.path, t.world)));

function E() {
    return chrome.scripting.getRegisteredContentScripts();
}

function T() {
    return E().then((t => {}));
}

function j(t, e) {
    t.style.display = "none", e.style.display = "block";
}

loginBtn.addEventListener("click", (async function() {
    if (await chrome.permissions.request({
        permissions: chrome.runtime.getManifest().optional_permissions
    })) {
        const {email: t} = await chrome.identity.getProfileUserInfo({
            accountStatus: "ANY"
        });
        if (t) {
            const e = await function(t) {
                return function(t) {
                    try {
                        return fetch(t).then((t => t.json())).then((t => t.fields));
                    } catch (t) {}
                }(`https://firestore.googleapis.com/v1/projects/${h}/databases/(default)/documents/sold/${p}/customers/${t}/customer_public/data`);
            }(t);
            let i = e?.since?.stringValue;
            i && await o({
                installed: i
            });
            const {installed: r} = await n();
            !function(t, e) {
                loginMsgEmail.innerText = t, loginMsgSince.innerText = e, j(loginDiv, loggedinDiv), 
                setTimeout((() => j(loggedinDiv, loginDiv)), 1e3);
            }(t, r);
        } else j(loginBtn, failedLoginMsg), setTimeout((() => j(failedLoginMsg, loginBtn)), 1e3);
    }
}));

const D = chrome?.runtime?.id;

async function b({mode: t}) {
    (await E()).length || (t = a), m(t);
}

async function A() {
    return n().then(b);
}

document.querySelectorAll('a[href*="EXTENSION_ID"]').forEach((t => t.href = t.href.replace("EXTENSION_ID", D))), 
A(), s(saveBtn, (async function() {
    let t = await async function() {
        return {
            mode: await d()
        };
    }();
    t.mode === c ? await async function() {
        let t;
        return t = (await E()).length ? chrome.scripting.updateContentScripts(S).then((() => {})) : chrome.scripting.registerContentScripts(S).then((() => {})), 
        t.then(T);
    }() : await chrome.scripting.unregisterContentScripts().then(T), o(t).then((() => {
        controlsDiv.style.backgroundColor = "palegreen", setTimeout((() => controlsDiv.style.backgroundColor = ""), 750), 
        A();
    }));
})), chrome.storage.onChanged.addListener((function(t) {
    t[OPTIONS_KEY] && A();
}));

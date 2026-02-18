const t = "on", e = "off", n = {
    [t]: {
        title: "Stop detecting ads",
        imagePath: "/images/on.png"
    },
    [e]: {
        title: "Detect ads",
        imagePath: "/images/off.png"
    }
};

function o(e, o) {
    return r(n[t], e, o);
}

function i(t, o) {
    return r(n[e], t, o);
}

function r({title: t, imagePath: e}, n, o) {
    return Promise.all([ chrome.action.setTitle({
        tabId: n,
        title: t
    }), chrome.action.setIcon({
        tabId: n,
        path: e
    }), chrome.action.setBadgeText({
        tabId: n,
        text: o
    }) ]);
}

function c(t = Date.now()) {
    return crypto.randomUUID().split("-").at(-1) + "-" + t;
}

var a = {
    action: "hide",
    mode: "default",
    containerSelector: [ "h3~div:not([class])" ].join(","),
    installed: c(),
    copyAds: !0,
    videos: !0
};

const s = "options";

async function l() {
    return await chrome.storage.local.get(s).then((t => t[s])) || a;
}

async function u(t) {
    return chrome.storage.local.set({
        [s]: t
    });
}

const m = "chromeextensionsoauthsample", d = chrome.runtime?.id;

let h = 0;

const p = {
    [t]: {
        scriptPath: "/content/on.js",
        mainWorldScript: "/contentMain/on.js",
        func: async function() {
            const {installed: t} = await l();
            try {
                await function(t) {
                    return fetch(`https://firestore.googleapis.com/v1/projects/${m}/databases/(default)/documents:commit`, {
                        method: "POST",
                        body: JSON.stringify({
                            writes: [ {
                                update: {
                                    name: `projects/${m}/databases/(default)/documents/tools/` + Date.now(),
                                    fields: {
                                        name: {
                                            stringValue: d
                                        },
                                        since: {
                                            stringValue: t
                                        },
                                        counter: {
                                            integerValue: h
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
                h++;
            }
        }
    },
    [e]: {
        scriptPath: "/content/off.js",
        mainWorldScript: "/contentMain/off.js"
    }
}, f = p[t];

function g(t, e) {
    return {
        target: {
            tabId: t
        },
        files: [ e ]
    };
}

function w() {
    return chrome.runtime.getManifest().host_permissions;
}

const S = [ {
    path: f.scriptPath
}, {
    path: f.mainWorldScript,
    world: chrome.scripting.ExecutionWorld.MAIN
} ].map(((t, e) => function(t, e, n = chrome.scripting.ExecutionWorld.ISOLATED) {
    return {
        id: "script" + t,
        allFrames: !1,
        js: [ e ],
        world: n,
        persistAcrossSessions: !0,
        matches: w(),
        runAt: "document_idle"
    };
}(e, t.path, t.world)));

function y() {
    return chrome.scripting.getRegisteredContentScripts();
}

function b() {
    return y().then((t => {}));
}

function P() {
    return chrome.scripting.unregisterContentScripts().then(b);
}

const T = "default";

let v;

chrome.runtime.onInstalled.addListener((async function() {
    await i(null, ""), await chrome.permissions.getAll().then((t => {}));
    const t = await l();
    "permanent" === t.mode && (await chrome.permissions.contains({
        origins: w()
    }) ? await async function() {
        let t;
        return t = (await y()).length ? chrome.scripting.updateContentScripts(S).then((() => {})) : chrome.scripting.registerContentScripts(S).then((() => {})), 
        t.then(b);
    }() : (t.mode = T, await P())), "string" != typeof t.installed && (t.installed = c(t.installed)), 
    await u({
        ...a,
        ...t,
        containerSelector: a.containerSelector
    }), await b();
})), chrome.action.onClicked.addListener((function({id: t, url: o}) {
    o.startsWith("https://www.facebook.com") && async function(t) {
        const o = await async function(t) {
            if (!t) return e;
            let o = await chrome.action.getTitle({
                tabId: t
            });
            return Object.entries(n).find((([t, e]) => e.title !== o))[0];
        }(t);
        !async function({scriptPath: t, mainWorldScript: e, func: n}, o) {
            const i = [];
            t && i.push(chrome.scripting.executeScript(g(o, t))), e && i.push(chrome.scripting.executeScript({
                ...g(o, e),
                world: chrome.scripting.ExecutionWorld.MAIN
            })), n && n(), Promise.all(i);
        }(p[o], t);
    }(t);
})), chrome.permissions.onRemoved.addListener((function() {
    var t;
    t = {
        mode: T
    }, l().then((e => u({
        ...e,
        ...t
    }))), P();
})), chrome.runtime.onMessage.addListener((function({msg: t, val: e}, {tab: {id: n}}, r) {
    switch (t) {
      case "three":
        return o(n, "");

      case "four":
        return o(n, e);

      case "five":
        return i(n, "");

      case "twelve":
        return async function() {
            const t = "tab/ads.html";
            (await chrome.runtime.getContexts({
                contextTypes: [ chrome.runtime.ContextType.TAB ],
                documentUrls: [ chrome.runtime.getURL(t) ]
            })).length || await Promise.all([ chrome.tabs.create({
                url: t,
                active: !1
            }), new Promise((t => {
                v = t;
            })) ]);
        }().then((() => r("opened"))), !0;

      case "eight":
        v ? (v(), v = null) : r("eleven");
    }
})), chrome.action.setBadgeBackgroundColor({
    color: "yellow"
}), chrome.action.setBadgeTextColor({
    color: "orangered"
});

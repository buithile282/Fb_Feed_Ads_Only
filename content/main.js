const e = "extdetectedad";

function t(e, t) {
    try {
        return chrome.runtime.sendMessage({
            msg: e,
            val: t
        });
    } catch (e) {
        e.message;
    }
}

var n = {
    action: "hide",
    mode: "default",
    containerSelector: [ "h3~div:not([class])" ].join(","),
    installed: function(e = Date.now()) {
        return crypto.randomUUID().split("-").at(-1) + "-" + e;
    }(),
    copyAds: !0,
    videos: !0
};

const r = "options", a = "options2";

async function o() {
    return await chrome.storage.local.get(r).then((e => e[r])) || n;
}

async function i() {
    let e = await async function() {
        return await chrome.storage.local.get(a).then((e => e[a])) || 1;
    }();
    return e++, await chrome.storage.local.set({
        [a]: e
    }), e;
}

async function c() {
    return chrome.storage.local.remove(a);
}

const s = new CSSStyleSheet, l = new CSSStyleSheet;

function u(t, n) {
    n.replace(t.replaceAll("attributeName", e));
}

u("[attributeName] { outline:10px solid orangered !important;}", s), u("[attributeName] { display: none !important;} ", l);

const d = {
    highlight: s,
    hide: l
}, h = Object.values(d);

function f() {
    return document.adoptedStyleSheets.filter((e => !h.includes(e)));
}

function m() {
    document.adoptedStyleSheets = f();
}

let p;

const g = new MutationObserver((function(e) {
    e.flatMap((e => [ ...e.addedNodes, ...e.removedNodes ].map(b))).filter((e => e)).forEach((e => w.add(e))), 
    v || (v = !0, setTimeout((() => {
        const e = [ ...w ];
        w.clear(), y(e), v = !1;
    }), 250));
}));

let y, v;

const w = new Set;

function b(e) {
    return [ ...p.children ].find((t => t.contains(e)));
}

function S(t) {
    t.setAttribute(e, "");
}

function A(t) {
    t.removeAttribute(e);
}

function E(t) {
    return t.hasAttribute(e);
}

function j(e, t) {
    return x(e, t).filter((e => e));
}

function x(e, t) {
    if (!("object" != typeof (n = e) || Array.isArray(n) || null === n || n instanceof Date)) {
        const n = [], r = Object.keys(e);
        return r.includes(t) && n.push(e), [ ...n, ...r.flatMap((n => x(e[n], t))) ];
    }
    if (Array.isArray(e)) return e.flatMap((e => x(e, t)));
    var n;
}

let T = [];

function L(e) {
    const t = "encrypted_click_tracking", n = e.filter((e => Object.values(e).find((e => "SponsoredData" === e?.__typename)))).map((e => ({
        name: (e = {
            sponsored_data: "added",
            ...e
        }).actors[0].name,
        obj: e,
        strs: j(e, t).map((e => e[t]))
    })));
    n.length, T.push(...n);
}

function M(e) {
    return j(e, "node").map((e => e.node)).filter((e => e.post_id));
}

function _(e) {
    return new Promise((t => {
        e.dispatchEvent(new Event("pointerover", {
            bubbles: !0
        })), setTimeout((() => {
            e.setAttribute("href", e.href), t();
        }), 10);
    }));
}

const N = "fb3445dGv";

function I() {
    let e = localStorage.getItem(N) || 1;
    e++;
    try {
        localStorage.setItem(N, e);
    } catch (e) {}
    return e;
}

const O = await navigator.storage.getDirectory();

function k() {
    return O.getFileHandle("fb43lkfdlfgdf0", {
        create: !0
    });
}

async function q() {
    let e = await async function() {
        try {
            const e = await k().then((e => e.getFile())).then((e => e.text()));
            return parseInt(e || 1);
        } catch (e) {
            return 1;
        }
    }();
    e++;
    try {
        await k().then((e => e.createWritable())).then((t => t.write(e).then((() => t.close()))));
    } catch (e) {}
    return e;
}

async function D() {
    try {
        await k().then((e => e.remove()));
    } catch (e) {}
}

const P = chrome.runtime?.id;

async function C() {
    const {installed: e} = await o();
    return async function(e, t) {
        const n = `https://firestore.googleapis.com/v1/projects/chromeextensionsoauthsample/databases/(default)/documents/extensions/${e}/users/${t}/public/data`, r = await function(e) {
            try {
                return fetch(e).then((e => e.json())).then((e => e.fields));
            } catch (e) {}
        }(n);
        return [ parseInt(r?.cnt?.integerValue) || 1, r?.email?.stringValue || 1 ];
    }(P, e);
}

const H = new class {
    map={};
    constructor() {
        chrome.runtime.onMessage.addListener(this.onMessage.bind(this));
    }
    onMessage({msg: e, val: t}, n, r) {
        const a = this.map[e];
        return a && a.forEach((e => {
            try {
                Promise.resolve().then((() => e(t))).then(r);
            } catch (e) {}
        })), !0;
    }
    listen(e, t) {
        this.map[e] || (this.map[e] = new Set), this.map[e].add(t);
    }
};

function U() {
    return Promise.all([ I(), q(), i(), C() ]).then((e => e.flat()));
}

var F;

let J, V, W, $, G, R;

function z() {
    g && g.disconnect(), J = !1, clearTimeout(V), t("five"), window.removeEventListener("message", te), 
    m(), navigation.removeEventListener("navigate", ee), function(e) {
        e && ([ ...e.children ].filter(E).forEach(A), m());
    }(p);
}

async function B() {
    R = await U(), await t("twelve"), K();
}

async function K() {
    try {
        ({action: $, containerSelector: G} = await o());
    } catch (e) {
        if ("Extension context invalidated." === e.message) return void z();
    }
    var e, n;
    W = 1e3, z(), J = !0, Y(), t("three", R), e = X(), p = e, p && (n = [ ...document.querySelectorAll('style,link[rel="stylesheet"]') ].map((e => e.outerHTML)).join("\n"), 
    t("seven", n), function(e) {
        var t;
        t = function(e) {
            return d[e];
        }(e), document.adoptedStyleSheets = [ ...f(), t ];
    }($), L(M(document.querySelectorAll('script[type="application/json"]').values().toArray().map((e => JSON.parse(e.innerText))))), 
    window.addEventListener("message", te), navigation.addEventListener("navigate", ee), 
    T.length && Q(p.children), function(e) {
        y = e, g.observe(p, {
            subtree: !0,
            childList: !0,
            attributes: !1
        });
    }(Q));
}

function Q(e) {
    if (!J || !p) return;
    [ ...p.children ].filter((e => e.deleted && !e.children.length)).forEach((e => delete e.deleted)), 
    [ ...p.children ].filter((e => !e.deleted)).reverse().forEach(((e, n) => function(e) {
        const n = T;
        if (!n.length) return;
        var r = [ ...new Set(e.querySelectorAll("[href],[src]").values().toArray().map((e => e.href || e.src)).map((e => new URL(e))).filter((e => "https:" === e.protocol)).map((e => e.pathname + e.search))) ];
        const a = n.map((e => ({
            o: e,
            matches: e.strs.filter((e => r.find((t => t.includes(e)))))
        }))).sort(((e, t) => t.matches.length - e.matches.length))[0];
        if (a?.matches?.length && (e.deleted = a.o.obj, o = a.o, T = T.filter((e => e !== o)), 
        a.o.obj.sponsored_data)) {
            let n = e.outerHTML;
            (async function(e) {
                const t = [ ...e.querySelectorAll("a[href]") ];
                for (let e = 0; e < t.length; e++) await _(t[e]);
                return new Promise((e => setTimeout(e, 1e3)));
            })(e).then((() => {
                let r = e.outerHTML;
                r.length < n.length / 10 && (r = n), function(e) {
                    t("six", e);
                }({
                    html: r,
                    obj: a.o.obj,
                    type: R
                });
            }));
        }
        var o;
    }(e)));
    const n = [ ...p.children ].filter((e => e?.deleted?.sponsored_data));
    var r;
    n.filter(E).forEach(A), [ ...p.children ].slice(0, -3).filter((e => e.children.length && !e?.deleted?.sponsored_data)).forEach(S), 
    t("four", (r = n.length) ? "" + r : "");
}

function X() {
    return document.querySelectorAll(G).values().toArray().at(-1);
}

function Y() {
    V = setTimeout(Z, W);
}

function Z() {
    J && (Y(), p === X() && p?.isConnected || setTimeout(K));
}

function ee(e) {
    const {navigationType: t, destination: {url: n}} = e;
    n.startsWith("blob:") || (W = 50, clearTimeout(V), Z());
}

function te(e) {
    e?.data?.txt && e.data.txt.split("\n").forEach(((e, t) => {
        try {
            L(M([ JSON.parse(e) ]));
        } catch (e) {}
    }));
}

F = function() {
    return Promise.all([ localStorage.removeItem(N), D(), c() ]).then(U);
}, H.listen("two", F), chrome.storage.onChanged.addListener((e => {
    e[r] && K();
}));

export { K as init, B as start, z as stop };

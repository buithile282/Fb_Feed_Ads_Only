import { utils as t, writeFileXLSX as e } from "../shared/lib/xlsx.mjs";

function n(t) {
    const e = document.createElement("template");
    e.innerHTML = t;
    const n = e.content;
    return n.querySelectorAll("[attributionsrc]").forEach((t => t.removeAttribute("attributionsrc"))), 
    [ ...n.querySelectorAll("div") ].filter((t => r(t))).forEach(i), [ ...n.querySelectorAll("span") ].filter((t => r(t) && function(t) {
        return ![ ...t.childNodes ].filter((t => t.nodeType === Node.TEXT_NODE)).map((t => t.nodeValue)).join("").trim();
    }(t))).forEach(i), n.firstElementChild;
}

function r(t) {
    return !t.classList.length && !t.getAttribute("style");
}

function o({name: t, actorId: e, publish_time: n, published: r, link: o, lastViewed: i}) {
    const a = document.createElement("div");
    return a.innerHTML = `<a class='linkToFacebook' data-actorid=${e} href="${o}" target="_blank">${t} <span>${n}</span> </a>`, 
    a.firstElementChild;
}

function i(t) {
    t.replaceWith(...t.childNodes), t.remove();
}

function a(t) {
    const e = t.comet_sections?.content?.story?.actors?.[0], n = e?.id, r = t.post_id, o = e?.name, i = t.publish_time, a = t.published, c = t.lastViewed;
    return {
        name: o,
        actorId: n,
        postId: r,
        publish_time: i,
        published: a,
        link: t.link,
        lastViewed: c
    };
}

let s = [];

const l = Date.now(), u = await navigator.storage.getDirectory();

function d(t) {
    const e = t.split("_|_");
    if (3 === e.length) return {
        actorId: e[0],
        postId: e[1],
        name: e[2]
    };
}

async function f(t) {
    var e;
    e = t, s = s.filter((t => t.obj.post_id !== e.obj.post_id)), s.push(e);
    try {
        const {obj: e} = t, {actorId: n, postId: r, name: o} = a(e), i = function(t, e, n) {
            return [ t, e, n ].join("_|_");
        }(n, r, o), c = await u.getFileHandle(i, {
            create: !0
        }), s = await c.createWritable();
        await s.write(JSON.stringify(t)), await s.close();
    } catch (t) {}
}

async function h(t) {
    let e = await async function() {
        const t = [];
        for await (let e of u.values()) if ("file" === e.kind) {
            const n = d(e.name);
            if (n) {
                const r = await e.getFile();
                t.push({
                    file: r,
                    ...n
                });
            }
        }
        return t;
    }();
    t && (e = e.filter(t));
    const n = [];
    for (let t = 0; t < e.length; t++) try {
        const r = e[t].file, o = JSON.parse(await r.text());
        n.push(o);
    } catch (t) {}
    return n;
}

const p = new CSSStyleSheet;

function m(t) {
    return actorsStyle.innerHTML = function(t = []) {
        if (!t.length) return "";
        const e = t.map((t => `[data-actorid="${t}"]`)).join(",");
        return "SELECTORS { display: none!important;} ".replace("SELECTORS", e);
    }(t), p;
}

let g, y;

function b(t) {
    return !("object" != typeof t || Array.isArray(t) || null === t || t instanceof Date);
}

function v(t, e) {
    const n = t[e];
    return b(n) ? (Object.entries(n).forEach((([n, r]) => {
        t[e + "__" + n] = r;
    })), delete t[e]) : Array.isArray(n) ? (n.forEach(((n, r) => {
        b(n) ? Object.entries(n).forEach((([n, o]) => {
            t[e + "__" + n + r] = o;
        })) : t[e + r] = n;
    })), delete t[e]) : void 0;
}

function S(t) {
    return Object.values(t).find((t => b(t) || Array.isArray(t)));
}

function w(t) {
    for (;S(t); ) Object.keys(t).forEach((e => v(t, e)));
}

const A = t => [ "ghl_title", "ghl_label", "ghl_mocked_footer_info" ].includes(t) || t.startsWith("__");

function _(t, e = A) {
    y = e;
    let n = JSON.stringify(t).length;
    for (E(t); JSON.stringify(t).length < n; ) n = JSON.stringify(t).length, E(t);
}

function E(t) {
    return Array.isArray(t) ? j(t) : b(t) ? k(t) : void 0;
}

function k(t) {
    Object.entries(t).forEach((([e, n]) => null === n || "" === n || y(e) ? delete t[e] : Array.isArray(n) ? n.length ? j(n) : delete t[e] : b(n) ? Object.keys(n).length ? k(n) : delete t[e] : void 0));
}

function j(t) {
    t.forEach((t => {
        b(t) && k(t);
    }));
}

function L(t, e) {
    return [ ...new Set(D(t, e).filter((t => t))) ];
}

function D(t, e) {
    if (b(t)) {
        const n = [], r = Object.keys(t);
        return r.includes(e) && n.push(t[e]), [ ...n, ...r.flatMap((n => D(t[n], e))) ];
    }
    if (Array.isArray(t)) return t.flatMap((t => D(t, e)));
}

function q(t) {
    const e = {
        obj: t.adData,
        html: t.outerHTML
    };
    if (!e.obj) throw "wrong container ";
    f(e);
}

function x(t) {
    return t.getAttribute("xlink:href");
}

const I = {};

let T = Promise.resolve();

function M(t, e) {
    const n = new URL(e).pathname;
    return I[t].find((t => t.includes(n)));
}

function O(t, e, n) {
    if ("image" === e.localName) {
        const r = M(t, x(e));
        r && (e.removeAttribute("href"), e.setAttribute("xlink:href", r), q(n));
    } else {
        const r = M(t, e.src);
        if (r) {
            if (e.src = r, e.poster) {
                const n = M(t, e.poster);
                n && (e.poster = n);
            }
            q(n);
        }
    }
}

function C(t) {
    const e = t.target;
    N(e, e.src);
}

function H(t) {
    const e = t.target;
    N(e, x(e));
}

function N(t, e) {
    if (e.startsWith("http")) {
        const e = t.closest("div[data-actorid]");
        try {
            !function(t, e, n) {
                I[t] ? O(t, e, n) : T = T.then((() => {
                    if (!I[t]) return (r = t, fetch(r, {
                        headers: {
                            accept: "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7",
                            "accept-encoding": "gzip, deflate, br, zstd",
                            "accept-language": "en-US,en;q=0.9,fr;q=0.8",
                            "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/134.0.0.0 Safari/537.36 Edg/134.0.0.0",
                            "viewport-width": 1272
                        },
                        credentials: "omit"
                    }).then((t => t.text()))).then((r => {
                        I[t] = [ ...new Set([ ...r.matchAll(/"(https:[^"]+)/g) ].map((t => t[1])).filter((t => t.includes("&oe"))).map((t => t.replaceAll("\\/", "/")))) ], 
                        O(t, e, n);
                    }));
                    var r;
                }));
            }(e.previousSibling.href, t, e);
        } catch (t) {}
    }
}

const V = {
    lastViewedAsc: (t, e) => t.obj.lastViewed - e.obj.lastViewed,
    publishedAsc: (t, e) => (t.obj.published || 0) - (e.obj.published || 0)
};

function $({name: t, actorId: e, checked: n, cnt: r}) {
    return `<label> <input type="checkbox" name="${t}"   value="${e}"${n ? "checked" : ""}>${t + (r > 1 ? " (" + r + ")" : "")}</label>`;
}

function W(t, e, n = !0) {
    return {
        actorId: t,
        name: e,
        checked: n
    };
}

function F() {
    return actorsDiv.querySelectorAll("input").values().toArray();
}

function J() {
    return F().map((t => W(t.value, t.name, t.checked)));
}

function U() {
    return [ ...new Set(J().filter((t => !t.checked)).map((t => t.actorId))) ];
}

function B() {
    [ ...g.querySelectorAll("video") ].filter((t => t.checkVisibility())).forEach((t => {
        const e = function(t) {
            const {x: e, y: n, width: r, height: o} = t.getBoundingClientRect();
            return function(t, e, n) {
                let r;
                return document.elementsFromPoint(e, n).filter((e => !r && !(r = t === e)));
            }(t, e + r / 2, n + o / 2);
        }(t);
        if (!e.length) return;
        const n = e.filter((t => "img" === t.localName)).sort(((t, e) => e.naturalHeight - t.naturalHeight));
        if (n.length) {
            let e = n[0].src;
            e.startsWith("https://") && (t.poster = e);
        }
        e.forEach((t => t.remove())), setTimeout((() => function(t) {
            q(t.closest("div[data-actorid]"));
        }(t)), 500);
    }));
}

function R(t, e) {
    const n = a(e);
    return t.dataset.actorid = n.actorId, function(t, e, n) {
        const r = [ ...g.children ].filter((t => t.adData)).map((t => ({
            el: t,
            obj: t.adData
        })));
        e.adData = n, r.push({
            desc: t,
            div: e,
            obj: n
        }), r.sort(V[sortSelect.value]);
        const i = r.findIndex((t => t.div));
        return 0 === i ? g.prepend(o(t), e) : r[i - 1].el.after(o(t), e), function({name: t, actorId: e}) {
            const n = J();
            n.find((t => t.actorId === e)) || (n.push(W(e, t)), n.sort(((t, e) => t.name.localeCompare(e.name))));
            const r = function() {
                const t = g.querySelectorAll("div").values().toArray().map((t => t.dataset.actorid)), e = Object.groupBy(t, (t => t));
                return Object.fromEntries(Object.entries(e).map((([t, e]) => [ t, e.length ])));
            }();
            var o;
            n.forEach((t => t.cnt = r[t.actorId])), o = n, actorsDiv.innerHTML = o.map($).join("");
        }(t), e;
    }(n, t, e);
}

function z() {
    spinnerDiv.style.removeProperty("display");
}

function P(t) {
    spinnerDiv.style.display = "block", requestAnimationFrame((() => {
        t().then((() => requestAnimationFrame(z)));
    }));
}

async function K(t) {
    P((() => async function(t) {
        let e = [];
        "all" === t.target.value ? (await async function() {
            if (await chrome.permissions.request({
                permissions: chrome.runtime.getManifest().optional_permissions
            })) {
                const {email: t} = await chrome.identity.getProfileUserInfo({
                    accountStatus: "ANY"
                });
                return t;
            }
        }(), e = await async function() {
            return h();
        }()) : e = await async function() {
            return h((t => t.file.lastModified >= l));
        }(), function(t) {
            s = t;
        }(e), actorsAllChkbx.checked = !0, m(), Y();
    }(t)));
}

function Y() {
    actorsDiv.innerHTML = "", g.replaceChildren(), s.forEach((t => function(t) {
        const e = n(t.html);
        return function(t) {
            [ ...t.querySelectorAll("img,video") ].forEach((t => t.addEventListener("error", C))), 
            [ ...t.querySelectorAll("image") ].forEach((t => t.addEventListener("error", H)));
        }(e), R(e, t.obj);
    }(t)));
}

async function G() {
    const t = U();
    Y(), function(t) {
        F().forEach((e => e.checked = !t.includes(e.value)));
    }(t);
}

function X() {
    m(U());
}

function Q(t) {
    const e = getComputedStyle(t);
    return {
        order: parseInt(e.order),
        position: e.position
    };
}

function Z(t) {
    const e = [ ...t.children ].map((t => ({
        el: t,
        ...Q(t)
    }))).filter((t => "absolute" !== t.position)).sort(((t, e) => t.order - e.order)).map((t => t.el.textContent)).join("");
    t.replaceWith(e);
}

function tt() {
    const t = [ ...document.styleSheets ].flatMap((t => [ ...t.cssRules ])).map((t => t.cssText ?? "")).join("\n");
    [ ...document.querySelectorAll("style,link") ].filter((t => t !== actorsStyle)).forEach((t => t.remove())), 
    function(t) {
        const e = document.createElement("style");
        document.head.append(e), e.textContent = t;
    }(t);
}

function et(t) {
    return String(t).padStart(2, "0");
}

let nt;

V.lastViewedDesc = (t, e) => -V.lastViewedAsc(t, e), V.publishedDesc = (t, e) => -V.publishedAsc(t, e), 
function(t) {
    var e;
    (t = function(t) {
        return t === document.body ? document : t;
    }(t)).adoptedStyleSheets = [ ...(e = t, e.adoptedStyleSheets.filter((t => t !== p))), m() ];
}(document), actorsDiv.addEventListener("change", X), sourceDiv.querySelectorAll('input[name="source"]').forEach((t => t.addEventListener("change", K))), 
sortSelect.addEventListener("change", (function(t) {
    P(G);
})), actorsAllChkbx.addEventListener("change", (function(t) {
    const e = t.target.checked;
    F().forEach((t => t.checked = e)), X();
})), chrome.runtime, [ "h3~div:not([class])" ].join(","), crypto.randomUUID().split("-").at(-1), 
rootDiv.remove(), downloadBtn.addEventListener("click", (function() {
    downloadBtn.disabled = !0;
    try {
        const n = function(t, e = []) {
            let n = structuredClone(t);
            return _(n), function(t) {
                t.forEach(w);
            }(n), e.forEach((t => n.forEach((e => delete e[t])))), function(t) {
                const e = function(t) {
                    const e = function(t) {
                        return new Set(t.flatMap(Object.keys)).values().toArray();
                    }(t);
                    return t.length < 2 ? e : e.filter((e => new Set(t.map((t => t[e]))).size > 1));
                }(t), n = e, r = [ n ];
                return t.forEach((t => r.push(n.map((e => t[e] && "string" == typeof t[e] ? t[e].substring(0, 32767) : t[e]))))), 
                r;
            }(n);
        }([ ...g.children ].map((t => t.adData)).filter((t => t)), [ "published", "lastViewed" ]);
        !function(n, r) {
            const o = t.book_new(), i = t.aoa_to_sheet(r);
            t.book_append_sheet(o, i, "Sheet1"), e(o, n, {
                compression: !0
            });
        }("ads".replaceAll(/[/\\:*?"<>|]/g, "_") + function() {
            const t = new Date;
            return "_" + [ t.getFullYear(), et(t.getMonth() + 1), et(t.getDate()), et(t.getHours()), et(t.getMinutes()), et(t.getSeconds()) ].join("");
        }() + ".xlsx", n);
    } finally {
        downloadBtn.disabled = !1;
    }
})), document.addEventListener("scrollend", (function() {
    nt || (nt = !0, setTimeout((() => {
        B(), nt = !1;
    }), 100));
})), chrome.runtime.onMessage.addListener((function({msg: t, val: e}, {tab: {id: r}}) {
    switch (t) {
      case "six":
        return async function(t) {
            const {type: e, ...r} = t;
            !async function(t) {
                !function(t) {
                    var e;
                    _(t, (t => [ "ghl_title", "ghl_label", "ghl_mocked_footer_info" ].includes(t) || t.startsWith("__"))), 
                    t.published = function(t) {
                        return L(t, "tracking").map(JSON.parse).flatMap((t => L(t, "publish_time"))).map((t => 1e3 * t))[0];
                    }(t), t.publish_time = (e = t.published) ? new Date(e).toLocaleString("en-US", {
                        hour12: !1,
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                        hour: "numeric",
                        minute: "numeric"
                    }) : "???", t.lastViewed = Date.now();
                    const {actorId: n, postId: r} = a(t);
                    t.link = `https://www.facebook.com/${n}/posts/${r}/`, t.published;
                }(t.obj);
                const e = function(t) {
                    const e = n(t.html);
                    e.querySelectorAll("[hidden]").forEach((t => {
                        t.removeAttribute("hidden"), t.classList.remove(t.classList[t.classList.length - 1]);
                    }));
                    const r = e.querySelector("video");
                    if (r) {
                        const e = function(t) {
                            let e = L(t, "progressive_urls").flat().find((t => "HD" === t?.metadata?.quality))?.progressive_url;
                            return e || (e = L(c, "browser_native_hd_url")[0], e || L(c, "browser_native_sd_url")[0]);
                        }(t.obj);
                        e ? r.src = e : r.removeAttribute("src"), r.setAttribute("controls", ""), r.setAttribute("preload", "metadata");
                    }
                    return R(e, t.obj);
                }(t);
                let r;
                function o() {
                    var n;
                    if (!r) return r = !0, n = e, B(), n.querySelectorAll("div,span").forEach((t => {
                        const e = getComputedStyle(t);
                        if ("absolute" === e.position) return "auto" !== e.top && parseInt(e.top) < -1e3 || "auto" !== e.left && parseInt(e.left) < -1e3 ? t.remove() : void 0;
                    })), [ ...n.querySelectorAll('[aria-labelledby]>span[style*="flex"]') ].forEach(Z), 
                    t.html = e.outerHTML, f(t);
                }
                requestAnimationFrame(o), setTimeout(o, 100);
            }(r);
        }(e);

      case "seven":
        return ot(e);
    }
}));

const rt = "LAST_HTML";

function ot(t) {
    var e;
    localStorage.setItem(rt, t), g || (function(t) {
        document.head.insertAdjacentHTML("beforeend", t);
    }(t), e = adContainer2, g = e, setTimeout(tt, 3e3));
}

"eleven" === await function() {
    try {
        return chrome.runtime.sendMessage({
            msg: "eight",
            val: void 0
        });
    } catch (t) {
        t.message;
    }
}() && ot(localStorage.getItem(rt));

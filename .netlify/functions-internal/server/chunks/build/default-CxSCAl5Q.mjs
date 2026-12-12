import { s as ssrRenderNuxtLink, N as NuxtLink } from './nuxt-link-pPIcuHdZ.mjs';
import { _ as _plugin_vue_export_helper_default } from '../virtual/entry.mjs';
import { N as ssrRenderAttrs, D as withCtx, O as createTextVNode, j as createVNode, X as ssrRenderSlot, B as useSSRContext } from '../_/vue.mjs';
import 'node:module';
import 'node:http';
import 'node:https';
import 'node:zlib';
import 'node:stream';
import 'node:buffer';
import 'node:util';
import 'node:url';
import 'node:net';
import 'node:fs';
import 'node:path';
import '../routes/renderer.mjs';
import '../nitro/nitro.mjs';
import 'unhead/server';
import 'unhead/legacy';
import 'unhead/plugins';
import 'node:events';
import 'node:crypto';
import 'vue-bundle-renderer/runtime';
import 'nostics';
import 'devalue';
import 'vue-router';

// app/layouts/default.vue
var _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(_attrs)}><header><div class="wrap nav">`);
	_push(ssrRenderNuxtLink(NuxtLink, {
		class: "brand gold",
		to: "/"
	}, {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`HOVISTA<small${_scopeId}>FRAMES</small>`);
			else return [createTextVNode("HOVISTA"), createVNode("small", null, "FRAMES")];
		}),
		_: 1
	}, _parent));
	_push(`<nav aria-label="Main"><ul><li>`);
	_push(ssrRenderNuxtLink(NuxtLink, { to: "/" }, {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`Home`);
			else return [createTextVNode("Home")];
		}),
		_: 1
	}, _parent));
	_push(`</li><li>`);
	_push(ssrRenderNuxtLink(NuxtLink, { to: "/products" }, {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`Products`);
			else return [createTextVNode("Products")];
		}),
		_: 1
	}, _parent));
	_push(`</li><li>`);
	_push(ssrRenderNuxtLink(NuxtLink, { to: "/about" }, {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`About`);
			else return [createTextVNode("About")];
		}),
		_: 1
	}, _parent));
	_push(`</li><li>`);
	_push(ssrRenderNuxtLink(NuxtLink, { to: "/contact" }, {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`Contact`);
			else return [createTextVNode("Contact")];
		}),
		_: 1
	}, _parent));
	_push(`</li></ul></nav>`);
	_push(ssrRenderNuxtLink(NuxtLink, {
		class: "btn",
		to: "/contact#quote"
	}, {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`Get quote`);
			else return [createTextVNode("Get quote")];
		}),
		_: 1
	}, _parent));
	_push(`</div></header><main id="top">`);
	ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
	_push(`</main><footer><div class="wrap"><div><strong class="gold" style="font:700 24px &#39;Cormorant Garamond&#39;,serif;letter-spacing:.1em;">HOVISTA FRAMES</strong><br>Doors • Windows • Better Living</div><div>Call <a href="tel:+910000000000">+91 00000 00000</a><br><a href="mailto:hello@hovista.example">hello@hovista.example</a></div><div>© 2026 Hovista Frames. All rights reserved.</div></div></footer></div>`);
}
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/default.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var default_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["ssrRender", _sfc_ssrRender]]);

export { default_default as default };
//# sourceMappingURL=default-CxSCAl5Q.mjs.map

import { u as useHead } from './head-Fm0LUfD7.mjs';
import { E as defineComponent, N as ssrRenderAttrs, P as ssrRenderAttr, u as unref, Q as includeBooleanAttr, R as ssrLooseContain, T as ssrLooseEqual, U as ssrInterpolate, r as reactive, G as ref, B as useSSRContext } from '../_/vue.mjs';
import '../virtual/entry.mjs';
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

// app/pages/contact.vue?vue&type=script&setup=true&lang.ts
var contact_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "contact",
	__ssrInlineRender: true,
	setup(__props) {
		useHead({ title: "Contact – Hovista Frames" });
		const form = reactive({
			name: "",
			phone: "",
			email: "",
			project: "",
			message: ""
		});
		const status = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}><div class="ph"><div class="wrap"><h1>Let&#39;s talk about your home</h1><p>Tell us what you need and we will help you choose the right frames.</p></div></div><section id="quote" class="sand"><div class="wrap quote"><div class="rv"><h2>Book a free consultation</h2><p>Share a few details and your email app will open with your request ready to send.</p><p><strong>Call:</strong> <a href="tel:+910000000000">+91 00000 00000</a></p><p><strong>Email:</strong> <a href="mailto:hello@hovista.example">hello@hovista.example</a></p></div><form class="rv"><div class="row"><label> Name <input${ssrRenderAttr("value", unref(form).name)} name="name" autocomplete="name" required></label><label> Phone <input${ssrRenderAttr("value", unref(form).phone)} name="phone" type="tel" autocomplete="tel" required></label></div><label> Email <input${ssrRenderAttr("value", unref(form).email)} name="email" type="email" autocomplete="email" required></label><label> What are you planning? <select name="project" required><option value="" disabled${includeBooleanAttr(Array.isArray(unref(form).project) ? ssrLooseContain(unref(form).project, "") : ssrLooseEqual(unref(form).project, "")) ? " selected" : ""}>Select a project</option><option${includeBooleanAttr(Array.isArray(unref(form).project) ? ssrLooseContain(unref(form).project, null) : ssrLooseEqual(unref(form).project, null)) ? " selected" : ""}>Windows</option><option${includeBooleanAttr(Array.isArray(unref(form).project) ? ssrLooseContain(unref(form).project, null) : ssrLooseEqual(unref(form).project, null)) ? " selected" : ""}>Doors</option><option${includeBooleanAttr(Array.isArray(unref(form).project) ? ssrLooseContain(unref(form).project, null) : ssrLooseEqual(unref(form).project, null)) ? " selected" : ""}>Windows and doors</option><option${includeBooleanAttr(Array.isArray(unref(form).project) ? ssrLooseContain(unref(form).project, null) : ssrLooseEqual(unref(form).project, null)) ? " selected" : ""}>Not sure yet</option></select></label><label> Tell us about your space <textarea name="message" rows="5" placeholder="Room, approximate size, or anything we should know">${ssrInterpolate(unref(form).message)}</textarea></label><button class="btn" type="submit">Prepare my enquiry</button><p class="note" aria-live="polite">${ssrInterpolate(unref(status))}</p></form></div></section></div>`);
		};
	}
});
// app/pages/contact.vue
var _sfc_setup = contact_vue_vue_type_script_setup_true_lang_default.setup;
contact_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/contact.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var contact_default = contact_vue_vue_type_script_setup_true_lang_default;

export { contact_default as default };
//# sourceMappingURL=contact-N1fhU-yW.mjs.map

import { a as useNuxtApp, k as defineProdDiagnostics, l as prodReporters, m as docsBase } from '../virtual/entry.mjs';
import { $ as watchEffect, x as getCurrentInstance, a0 as onScopeDispose, m as hasInjectionContext, n as inject, v as getCurrentScope, G as ref, u as unref } from '../_/vue.mjs';

// node_modules/.pnpm/unhead@3.5.5_esbuild@0.28.2_rolldown@1.4.0_rollup@4.70.2_vite@8.4.2_esbuild@0.28.2_jiti@2.7.0_terser@5.51.4_/node_modules/unhead/dist/shared/unhead.mZmt1d9n.mjs
// @__NO_SIDE_EFFECTS__
function isUnsafeKey(key) {
	return key === "__proto__" || key === "constructor" || key === "prototype";
}
var isPrim = (v) => !v || typeof v != "object" && typeof v != "function";
function walkResolver(val, resolve, key, skipPrim = !resolve || !!resolve._static) {
	if (key === "_resolver") return val;
	typeof val == "function" && key !== "titleTemplate" && !key?.startsWith("on") && (val = val());
	const v = resolve ? resolve(key, val) : val;
	if (!v || typeof v != "object") return v;
	if (Array.isArray(v)) {
		let out;
		for (let i = 0; i < v.length; i++) {
			const item = v[i], r = skipPrim && isPrim(item) ? item : walkResolver(item, resolve, void 0, skipPrim);
			!out && r !== item && (out = v.slice(0, i)), out && (out[i] = r);
		}
		return out || v;
	}
	if (v.constructor === Object) {
		let next;
		for (const k in v) {
			const unsafe = /* @__PURE__ */ isUnsafeKey(k), child = unsafe ? void 0 : v[k], r = unsafe ? void 0 : skipPrim && isPrim(child) ? child : walkResolver(child, resolve, k, skipPrim);
			if (!next && (unsafe || r !== child)) {
				next = {};
				for (const pk in v) {
					if (pk === k) break;
					next[pk] = v[pk];
				}
			}
			next && !unsafe && (next[k] = r);
		}
		return next || v;
	}
	return v;
}
// @__NO_SIDE_EFFECTS__
function injectHead$1() {
	const instance = hasInjectionContext() && inject("usehead");
	if (instance) return instance;
	throw new Error("useHead() was called without provide context, ensure you call it through the setup() function.");
}
// node_modules/.pnpm/@unhead+vue@3.5.5_@oxc-project+types@0.161.0_esbuild@0.28.2_lightningcss@1.33.0_rolldow_b859713c19a8998d9122f28c2c97fb55/node_modules/@unhead/vue/dist/shared/vue.CRUyf2JW.mjs
var resolveRefs = (_, value) => unref(value);
function useHead$1(input, options = {}) {
	const head = options.head || /* @__PURE__ */ injectHead$1();
	if (head.ssr) return head.push(input || {}, options);
	const scope = getCurrentScope();
	if (scope && !scope.active) return {
		patch() {},
		dispose() {},
		_i: -1
	};
	const deactivated = ref(false);
	if (options.onRendered && scope) {
		const _onRendered = options.onRendered;
		options = {
			...options,
			onRendered: (ctx) => scope.run(() => _onRendered(ctx))
		};
	}
	let entry;
	watchEffect(() => {
		const i = deactivated.value ? {} : walkResolver(input, resolveRefs);
		if (entry) entry.patch(i);
		else entry = head.push(i, options);
	});
	if (getCurrentInstance()) ; else if (scope) onScopeDispose(() => entry.dispose());
	return entry;
}
// node_modules/.pnpm/nuxt@4.7.1_@babel+plugin-syntax-jsx@7.29.17_@babel+core@7.29.19__@babel+plugin-syntax-t_4788b6463ec23259e6b47c2b6d67f42f/node_modules/nuxt/dist/app/diagnostics/head.js
/**
* E6xxx
* Head / unhead runtime diagnostics.
*/
var unheadDiagnostics = /* #__PURE__ */ defineProdDiagnostics({
	docsBase,
	reporters: prodReporters
});
// node_modules/.pnpm/nuxt@4.7.1_@babel+plugin-syntax-jsx@7.29.17_@babel+core@7.29.19__@babel+plugin-syntax-t_4788b6463ec23259e6b47c2b6d67f42f/node_modules/nuxt/dist/head/runtime/composables.js
/**
* Injects the head client from the Nuxt context or Vue inject.
*/
function injectHead(nuxtApp) {
	const nuxt = nuxtApp || useNuxtApp();
	return nuxt.ssrContext?.head || nuxt.runWithContext(() => {
		if (hasInjectionContext()) {
			const head = inject("usehead");
			if (!head) throw unheadDiagnostics.NUXT_E6001();
			return head;
		}
	});
}
function useHead(input, options = {}) {
	return useHead$1(input, {
		head: options.head || injectHead(options.nuxt),
		...options
	});
}

export { useHead as u };
//# sourceMappingURL=head-Fm0LUfD7.mjs.map

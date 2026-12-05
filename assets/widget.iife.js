var EngCalcWidget=(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:`Module`});var t=`2.4`,n=[`BYN`,`RUB`,`USD`,`EUR`,`KZT`],r=[`furniture_facade`,`corrugated_fefco`,`sheet_metal_hvac`],i=[`half_up`,`half_even`,`ceil`,`floor`],a=[`line_item`,`total`],o=[`before_dealer_discount`,`after_dealer_discount`],s=[`pcs`,`m2`,`item`,`pct_material`,`lm_perimeter`,`lm_width`],c=[`wholesale_discount`,`retail_markup`],l=/^#[0-9A-Fa-f]{6}$/,u=/^[0-9a-fA-F]{64}$/,d=[`http://`,`https://`,`//`];function f(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function p(e){return typeof e==`string`&&e.trim().length>0}function m(e){return typeof e==`number`&&Number.isFinite(e)}function h(e){return typeof e==`number`&&Number.isInteger(e)&&e>0}function g(e){return typeof e==`number`&&Number.isInteger(e)&&e>=0}function _(e){return p(e)&&!Number.isNaN(Date.parse(e))}function v(e){let t=e.trim().toLowerCase();return t.startsWith(`data:image/`)?!1:d.some(e=>t.startsWith(e))||t.includes(`://`)}function y(e,t,n,r){let i=new Set(t);for(let t of Object.keys(e))i.has(t)||r.push(`${n}: unexpected key '${t}' (extra fields/formulas are forbidden)`)}function b(e,t){return typeof e==`string`&&t.includes(e)}function x(e,t,n){f(e)?(y(e,[`min`,`max`,`step`],t,n),h(e.min)||n.push(`${t}.min: must be integer > 0`),h(e.max)||n.push(`${t}.max: must be integer > 0`),e.step!==void 0&&!h(e.step)&&n.push(`${t}.step: must be integer >= 1`),h(e.min)&&h(e.max)&&e.max<e.min&&n.push(`${t}: max (${e.max}) must be >= min (${e.min})`)):n.push(`${t}: expected object`)}function S(e){let t=[];if(!f(e))return{ok:!1,errors:[`root: expected JSON object`]};y(e,[`meta`,`rounding`,`rules`,`geometry`,`materials`,`options`,`dealers`],`root`,t);let u=e.meta,d=new Set;if(!f(u))t.push(`meta: expected object`);else{if(y(u,[`schema_version`,`company`,`vertical`,`currency_base`,`exchange_rates`,`rates_source`,`rates_fetched_at`,`updated_at`,`branding`],`meta`,t),u.schema_version!==`2.4`&&t.push(`meta.schema_version: expected '2.4'`),p(u.company)||t.push(`meta.company: required non-empty string`),b(u.vertical,r)||t.push(`meta.vertical: invalid value '${String(u.vertical)}'`),b(u.currency_base,n)||t.push(`meta.currency_base: invalid currency '${String(u.currency_base)}'`),p(u.rates_source)||t.push(`meta.rates_source: required non-empty string`),_(u.rates_fetched_at)||t.push(`meta.rates_fetched_at: must be ISO 8601 datetime`),_(u.updated_at)||t.push(`meta.updated_at: must be ISO 8601 datetime`),!f(u.exchange_rates)||Object.keys(u.exchange_rates).length===0)t.push(`meta.exchange_rates: expected non-empty object`);else{for(let[e,r]of Object.entries(u.exchange_rates))b(e,n)?d.add(e):t.push(`meta.exchange_rates: unsupported currency '${e}'`),(!m(r)||r<=0)&&t.push(`meta.exchange_rates.${e}: must be finite number > 0`);if(b(u.currency_base,n)){let e=u.exchange_rates[u.currency_base];e===void 0?t.push(`meta.exchange_rates: missing currency_base '${u.currency_base}'`):(!m(e)||Math.abs(e-1)>1e-9)&&t.push(`meta.exchange_rates.${u.currency_base}: must equal 1.0`)}}if(u.branding!==void 0){if(!f(u.branding))t.push(`meta.branding: expected object`);else{y(u.branding,[`accent_color`,`accent_text_color`,`surface_color`,`logo_svg_data_uri`,`disclaimer`,`phone`,`website`,`manager_note`],`meta.branding`,t);for(let e of[`accent_color`,`accent_text_color`,`surface_color`]){let n=u.branding[e];n===void 0||typeof n==`string`&&l.test(n.trim())||t.push(`meta.branding.${e}: must be #RRGGBB`)}u.branding.disclaimer!==void 0&&!p(u.branding.disclaimer)&&t.push(`meta.branding.disclaimer: must be non-empty string`),u.branding.logo_svg_data_uri!==void 0&&u.branding.logo_svg_data_uri!==null&&(typeof u.branding.logo_svg_data_uri!=`string`||v(u.branding.logo_svg_data_uri))&&t.push(`meta.branding.logo_svg_data_uri: external URLs are forbidden`)}}}let S=e.rounding;f(S)?(y(S,[`minor_unit_scale`,`mode`,`step_minor_units`,`apply_at`],`rounding`,t),S.minor_unit_scale!==100&&t.push(`rounding.minor_unit_scale: must equal 100`),b(S.mode,i)||t.push(`rounding.mode: invalid '${String(S.mode)}'`),h(S.step_minor_units)||t.push(`rounding.step_minor_units: must be integer >= 1`),b(S.apply_at,a)||t.push(`rounding.apply_at: invalid '${String(S.apply_at)}'`)):t.push(`rounding: expected object`);let C=e.rules;if(!f(C))t.push(`rules: expected object`);else{if(y(C,[`min_area_m2`,`width_mm`,`height_mm`,`oversize_height_mm`,`oversize_surcharge_pct`,`surcharge_order`,`volume_discounts`,`min_order_total`,`small_order_threshold_m2`,`small_order_surcharge`],`rules`,t),(!m(C.min_area_m2)||C.min_area_m2<0)&&t.push(`rules.min_area_m2: must be finite number >= 0`),x(C.width_mm,`rules.width_mm`,t),x(C.height_mm,`rules.height_mm`,t),h(C.oversize_height_mm)||t.push(`rules.oversize_height_mm: must be integer > 0`),(!m(C.oversize_surcharge_pct)||C.oversize_surcharge_pct<0)&&t.push(`rules.oversize_surcharge_pct: must be finite number >= 0`),b(C.surcharge_order,o)||t.push(`rules.surcharge_order: invalid '${String(C.surcharge_order)}'`),C.volume_discounts!==void 0){if(!Array.isArray(C.volume_discounts))t.push(`rules.volume_discounts: expected array`);else{let e=0;C.volume_discounts.forEach((n,r)=>{let i=`rules.volume_discounts[${r}]`;f(n)?(y(n,[`min_area_m2`,`discount_pct`],i,t),!m(n.min_area_m2)||n.min_area_m2<=0?t.push(`${i}.min_area_m2: must be > 0`):n.min_area_m2<=e?t.push(`${i}.min_area_m2: must be strictly ascending`):e=n.min_area_m2,(!m(n.discount_pct)||n.discount_pct<0||n.discount_pct>=100)&&t.push(`${i}.discount_pct: must be in [0, 100)`)):t.push(`${i}: expected object`)})}}C.min_order_total!==void 0&&C.min_order_total!==null&&(!m(C.min_order_total)||C.min_order_total<0)&&t.push(`rules.min_order_total: must be finite number >= 0`),C.small_order_threshold_m2!==void 0&&C.small_order_threshold_m2!==null&&(!m(C.small_order_threshold_m2)||C.small_order_threshold_m2<=0)&&t.push(`rules.small_order_threshold_m2: must be finite number > 0`),C.small_order_surcharge!==void 0&&(!m(C.small_order_surcharge)||C.small_order_surcharge<0)&&t.push(`rules.small_order_surcharge: must be finite number >= 0`)}let w=new Set;Array.isArray(e.options)?e.options.forEach((e,n)=>{let r=`options[${n}]`;f(e)?(y(e,[`id`,`name`,`unit`,`price`,`exclusive_group`,`min_height_mm`],r,t),p(e.id)?w.has(e.id.trim())?t.push(`${r}.id: duplicate option id '${e.id}'`):w.add(e.id.trim()):t.push(`${r}.id: required non-empty string`),p(e.name)||t.push(`${r}.name: required non-empty string`),b(e.unit,s)||t.push(`${r}.unit: invalid unit '${String(e.unit)}'`),(!m(e.price)||e.price<0)&&t.push(`${r}.price: must be finite number >= 0`),e.exclusive_group!==void 0&&e.exclusive_group!==null&&(p(e.exclusive_group)||t.push(`${r}.exclusive_group: must be non-empty string`)),e.min_height_mm!==void 0&&e.min_height_mm!==null&&(h(e.min_height_mm)||t.push(`${r}.min_height_mm: must be integer > 0`))):t.push(`${r}: expected object`)}):t.push(`options: expected array`);let T=e.geometry;if(!f(T))t.push(`geometry: expected object`);else{if(y(T,[`facade_cutout`,`hinge_cups`,`fefco_dieline_params`],`geometry`,t),T.facade_cutout!==void 0&&T.facade_cutout!==null){let e=T.facade_cutout;f(e)?(y(e,[`type`,`min_frame_stile_mm`,`min_facade_width_for_cutout_mm`,`min_facade_height_for_cutout_mm`,`corner_radius_mm`,`option_id`],`geometry.facade_cutout`,t),e.type!==`showcase_window`&&t.push(`geometry.facade_cutout.type: must be 'showcase_window'`),h(e.min_frame_stile_mm)||t.push(`geometry.facade_cutout.min_frame_stile_mm: must be integer > 0`),h(e.min_facade_width_for_cutout_mm)||t.push(`geometry.facade_cutout.min_facade_width_for_cutout_mm: must be integer > 0`),h(e.min_facade_height_for_cutout_mm)||t.push(`geometry.facade_cutout.min_facade_height_for_cutout_mm: must be integer > 0`),g(e.corner_radius_mm)||t.push(`geometry.facade_cutout.corner_radius_mm: must be integer >= 0`),p(e.option_id)?w.has(e.option_id.trim())||t.push(`geometry.facade_cutout.option_id '${e.option_id}' does not exist in options`):t.push(`geometry.facade_cutout.option_id: required non-empty string`)):t.push(`geometry.facade_cutout: expected object`)}if(T.hinge_cups!==void 0&&T.hinge_cups!==null){let e=T.hinge_cups;if(!f(e))t.push(`geometry.hinge_cups: expected object`);else if(y(e,[`edge_inset_mm`,`top_bottom_offset_mm`,`cup_diameter_mm`,`option_id`,`count_by_height_mm`],`geometry.hinge_cups`,t),h(e.edge_inset_mm)||t.push(`geometry.hinge_cups.edge_inset_mm: must be integer > 0`),h(e.top_bottom_offset_mm)||t.push(`geometry.hinge_cups.top_bottom_offset_mm: must be integer > 0`),e.cup_diameter_mm!==void 0&&!h(e.cup_diameter_mm)&&t.push(`geometry.hinge_cups.cup_diameter_mm: must be integer > 0`),p(e.option_id)?w.has(e.option_id.trim())||t.push(`geometry.hinge_cups.option_id '${e.option_id}' does not exist in options`):t.push(`geometry.hinge_cups.option_id: required non-empty string`),!Array.isArray(e.count_by_height_mm)||e.count_by_height_mm.length===0)t.push(`geometry.hinge_cups.count_by_height_mm: expected non-empty array`);else{let n=0;e.count_by_height_mm.forEach((e,r)=>{let i=`geometry.hinge_cups.count_by_height_mm[${r}]`;f(e)?(y(e,[`max_height_mm`,`count`],i,t),h(e.max_height_mm)?e.max_height_mm<=n?t.push(`${i}.max_height_mm: must be strictly ascending`):n=e.max_height_mm:t.push(`${i}.max_height_mm: must be integer > 0`),h(e.count)||t.push(`${i}.count: must be integer >= 1`)):t.push(`${i}: expected object`)})}}if(T.fefco_dieline_params!==void 0&&T.fefco_dieline_params!==null){let e=T.fefco_dieline_params;f(e)?(y(e,[`code`,`glue_tab_mm`,`crease_allowance_mm`,`flap_extra_mm`],`geometry.fefco_dieline_params`,t),p(e.code)||t.push(`geometry.fefco_dieline_params.code: required non-empty string`),h(e.glue_tab_mm)||t.push(`geometry.fefco_dieline_params.glue_tab_mm: must be integer > 0`),g(e.crease_allowance_mm)||t.push(`geometry.fefco_dieline_params.crease_allowance_mm: must be integer >= 0`),g(e.flap_extra_mm)||t.push(`geometry.fefco_dieline_params.flap_extra_mm: must be integer >= 0`)):t.push(`geometry.fefco_dieline_params: expected object`)}}let E=new Set;!Array.isArray(e.materials)||e.materials.length===0?t.push(`materials: expected non-empty array`):e.materials.forEach((e,n)=>{let r=`materials[${n}]`;if(!f(e))t.push(`${r}: expected object`);else{if(y(e,[`sku`,`category`,`name`,`price_m2`,`hex`,`weight_kg_m2`,`lead_time_days`,`thickness_mm`,`finish`],r,t),!p(e.sku))t.push(`${r}.sku: required non-empty string`);else{let n=e.sku.trim().toUpperCase();E.has(n)?t.push(`${r}.sku: duplicate material SKU '${e.sku}'`):E.add(n)}p(e.category)||t.push(`${r}.category: required non-empty string`),p(e.name)||t.push(`${r}.name: required non-empty string`),(!m(e.price_m2)||e.price_m2<=0)&&t.push(`${r}.price_m2: must be finite number > 0`),typeof e.hex==`string`&&l.test(e.hex.trim())||t.push(`${r}.hex: must be #RRGGBB`),(!m(e.weight_kg_m2)||e.weight_kg_m2<=0)&&t.push(`${r}.weight_kg_m2: must be finite number > 0`),h(e.lead_time_days)||t.push(`${r}.lead_time_days: must be integer >= 1`),e.thickness_mm!==void 0&&!h(e.thickness_mm)&&t.push(`${r}.thickness_mm: must be integer > 0`)}});let D=new Set;return Array.isArray(e.dealers)?e.dealers.forEach((e,r)=>{let i=`dealers[${r}]`;f(e)?(y(e,[`id`,`name`,`currency`,`price_mode`,`discount_pct`,`markup_pct`,`logo_path`,`contact`],i,t),p(e.id)?D.has(e.id.trim())?t.push(`${i}.id: duplicate dealer id '${e.id}'`):D.add(e.id.trim()):t.push(`${i}.id: required non-empty string`),p(e.name)||t.push(`${i}.name: required non-empty string`),b(e.currency,n)?d.has(e.currency)||t.push(`${i}.currency: '${e.currency}' not found in meta.exchange_rates`):t.push(`${i}.currency: invalid currency '${String(e.currency)}'`),b(e.price_mode,c)||t.push(`${i}.price_mode: invalid '${String(e.price_mode)}'`),(!m(e.discount_pct)||e.discount_pct<0||e.discount_pct>=100)&&t.push(`${i}.discount_pct: must be in [0, 100)`),(!m(e.markup_pct)||e.markup_pct<0)&&t.push(`${i}.markup_pct: must be finite number >= 0`)):t.push(`${i}: expected object`)}):t.push(`dealers: expected array`),t.length>0?{ok:!1,errors:t}:{ok:!0,value:e}}function C(e){let t=[];return f(e)?(y(e,[`schema_version`,`catalog_url`,`sha256`,`updated_at`,`company`,`materials_count`],`manifest`,t),e.schema_version!==`2.4`&&t.push(`manifest.schema_version: expected '2.4'`),p(e.catalog_url)?(v(e.catalog_url)||!e.catalog_url.trim().toLowerCase().endsWith(`.json`))&&t.push(`manifest.catalog_url: must be a relative same-origin .json path`):t.push(`manifest.catalog_url: required non-empty string`),typeof e.sha256==`string`&&u.test(e.sha256.trim())||t.push(`manifest.sha256: must be 64-character hex digest`),_(e.updated_at)||t.push(`manifest.updated_at: must be ISO 8601 datetime`),p(e.company)||t.push(`manifest.company: required non-empty string`),h(e.materials_count)||t.push(`manifest.materials_count: must be integer >= 1`),t.length>0?{ok:!1,errors:t}:{ok:!0,value:e}):{ok:!1,errors:[`manifest: expected JSON object`]}}var w={BYN:`BYN`,RUB:`₽`,USD:`$`,EUR:`€`,KZT:`₸`};function T(e){let t=(typeof e==`number`?e.toString():e).trim();if(!t||t===`NaN`||t===`Infinity`||t===`-Infinity`)throw Error(`Invalid finite decimal value: '${t}'`);let n=1n,r=t;r.startsWith(`-`)?(n=-1n,r=r.slice(1)):r.startsWith(`+`)&&(r=r.slice(1));let i=0,a=r.search(/[eE]/);a!==-1&&(i=Number.parseInt(r.slice(a+1),10),r=r.slice(0,a));let o=r.indexOf(`.`),s,c=0;o===-1?s=r:(s=r.slice(0,o)+r.slice(o+1),c=r.length-o-1);let l=c-i,u=BigInt(s||`0`)*n;return l>=0?{num:u,den:10n**BigInt(l)}:{num:u*10n**BigInt(-l),den:1n}}function E(e,t){let n=T(e),r=10n**BigInt(t);return BigInt(k(n.num*r,n.den,`half_up`,1))}function D(e,t){return e.den===t.den?{num:e.num+t.num,den:e.den}:{num:e.num*t.den+t.num*e.den,den:e.den*t.den}}function O(e,t){return{num:e.num*t.num,den:e.den*t.den}}function k(e,t,n,r=1){if(t<=0n)throw Error(`Denominator must be positive`);let i=BigInt(r);if(i<=0n)throw Error(`stepMinorUnits must be >= 1`);let a=e<0n,o=a?-e:e,s=t*i,c=o/s,l=o%s,u=c;if(l>0n)switch(n){case`half_up`:2n*l>=s&&(u=c+1n);break;case`half_even`:{let e=2n*l;(e>s||e===s&&c%2n!=0n)&&(u=c+1n);break}case`ceil`:a||(u=c+1n);break;case`floor`:a&&(u=c+1n)}let d=u*i;return Number(a?-d:d)}function A(e,t){let n=e<0?`−`:``,r=Math.abs(Math.trunc(e)),i=Math.floor(r/100),a=String(r%100).padStart(2,`0`);return`${n}${i.toString().replace(/\B(?=(\d{3})+(?!\d))/g,`\xA0`)}.${a}\u00a0${w[t]??t}`}var j=1000000n,M=1000n,N=10000n;function P(e,t){let n=t.hinge_cups;if(!n||n.count_by_height_mm.length===0)return 0;for(let t of n.count_by_height_mm)if(e<=t.max_height_mm)return t.count;return n.count_by_height_mm[n.count_by_height_mm.length-1].count}function ee(e,t){let n=[],{rules:r,geometry:i}=t;if(e.width_mm<r.width_mm.min||e.width_mm>r.width_mm.max){let t=Math.min(r.width_mm.max,Math.max(r.width_mm.min,Math.round(e.width_mm)));n.push({code:`WIDTH_OUT_OF_RANGE`,severity:`error`,message:`Ширина ${e.width_mm} мм вне допусков станка (${r.width_mm.min}–${r.width_mm.max} мм).`,autoFix:{width_mm:t}})}if(e.height_mm<r.height_mm.min||e.height_mm>r.height_mm.max){let t=Math.min(r.height_mm.max,Math.max(r.height_mm.min,Math.round(e.height_mm)));n.push({code:`HEIGHT_OUT_OF_RANGE`,severity:`error`,message:`Высота ${e.height_mm} мм вне допусков станка (${r.height_mm.min}–${r.height_mm.max} мм).`,autoFix:{height_mm:t}})}if(e.has_cutout&&i.facade_cutout){let t=i.facade_cutout,r=Math.max(t.min_facade_width_for_cutout_mm,t.min_frame_stile_mm*2+40),a=Math.max(t.min_facade_height_for_cutout_mm,t.min_frame_stile_mm*2+40);(e.width_mm<r||e.height_mm<a)&&n.push({code:`CUTOUT_TOO_SMALL`,severity:`error`,message:`Вырез под витрину требует фасад минимум ${r}×${a} мм (рамка от ${t.min_frame_stile_mm} мм).`,autoFix:{width_mm:Math.max(e.width_mm,r),height_mm:Math.max(e.height_mm,a)}})}r.oversize_surcharge_pct>0&&e.height_mm>r.oversize_height_mm&&e.height_mm<=r.height_mm.max&&n.push({code:`OVERSIZE_SURCHARGE`,severity:`warning`,message:`Негабарит по высоте (> ${r.oversize_height_mm} мм): применяется наценка +${r.oversize_surcharge_pct}%.`,autoFix:{height_mm:r.oversize_height_mm}});let a=e.width_mm*e.height_mm/1e6;return a>0&&a<r.min_area_m2&&n.push({code:`MIN_AREA_APPLIED`,severity:`warning`,message:`Площадь ${a.toFixed(3)} м² меньше минимальной (${r.min_area_m2} м²) — расчет идет по ${r.min_area_m2} м².`}),n}function te(e,t){let n=e.materials.find(e=>e.sku.toUpperCase()===t.trim().toUpperCase());if(!n)throw Error(`Unknown material SKU: '${t}'`);return n}function ne(e,t){if(!t)return null;let n=e.dealers.find(e=>e.id===t);if(!n)throw Error(`Unknown dealer id: '${t}'`);return n}function re(e,t){return e.options.find(e=>e.id===t)}function ie(e,t){if(!t)return e;let n=E(t.discount_pct,2),r=t.price_mode===`retail_markup`?E(t.markup_pct,2):0n,i={num:N-n,den:N},a={num:N+r,den:N};return O(O(e,i),a)}function ae(e,t,n,r,i){let a=i?E(i.discount_pct,2):0n,o=i&&i.price_mode===`retail_markup`?E(i.markup_pct,2):0n,s={num:N-a,den:N},c={num:N+o,den:N},l=t?{num:n,den:N}:{num:0n,den:N},u,d;if(r===`before_dealer_discount`){let t=O(e,l);u=O(D(e,t),s),d=O(t,s)}else{let t=O(e,s),n=O(e,l);u=D(t,n),d=n}return{finalRational:O(u,c),oversizeRational:O(d,c)}}function oe(e,t,n,r){let i=ne(t,n),a=r??i?.currency??t.meta.currency_base,o=t.meta.exchange_rates[a];if(o===void 0)throw Error(`Currency '${a}' is not defined in meta.exchange_rates`);let s=T(o),{finalRational:c}=ae({num:E(e,2),den:1n},!1,0n,t.rules.surcharge_order,i),l=O(c,s);return k(l.num,l.den,t.rounding.mode,t.rounding.step_minor_units)}function se(e,t){let n=te(t,e.sku),r=ne(t,e.dealer_id),i=e.currency??r?.currency??t.meta.currency_base,a=t.meta.exchange_rates[i];if(a===void 0)throw Error(`Currency '${i}' is not defined in meta.exchange_rates`);let o=Math.max(1,Math.trunc(e.quantity)),s=Math.max(1,Math.trunc(e.width_mm)),c=Math.max(1,Math.trunc(e.height_mm)),l=ee({...e,width_mm:s,height_mm:c,quantity:o},t),u=BigInt(s)*BigInt(c),d=E(t.rules.min_area_m2,6),f=u>d?u:d,p={num:E(n.price_m2,2)*f,den:j},m=e.has_hinges?e.hinge_count_override&&e.hinge_count_override>0?Math.trunc(e.hinge_count_override):P(c,t.geometry):0,h=T(a),{mode:g,step_minor_units:_}=t.rounding,v={num:0n,den:j},y=[],b=new Set,x=new Set,S=(e,t)=>{if(t<=0)return;if(e.min_height_mm!=null&&c<e.min_height_mm){l.push({code:`OPTION_MIN_HEIGHT_NOT_MET`,severity:`warning`,message:`Опция «${e.name}» доступна при высоте от ${e.min_height_mm} мм и не включена в расчет.`});return}let n=e.exclusive_group?.trim()||null;if(n!==null&&x.has(n))return;b.add(e.id),n!==null&&x.add(n);let i=E(e.price,2),a;if(e.unit===`m2`)a={num:i*f*BigInt(t),den:j};else if(e.unit===`pct_material`){let n=E(e.price,2);a=O(p,{num:n*BigInt(t),den:N})}else a=e.unit===`lm_perimeter`?{num:i*(2n*(BigInt(s)+BigInt(c)))*BigInt(t),den:M}:e.unit===`lm_width`?{num:i*BigInt(s)*BigInt(t),den:M}:{num:i*BigInt(t),den:1n};v=D(v,a);let o=O(ie(a,r),h),u=e.unit===`pct_material`?k(o.num,o.den*BigInt(t),g,_):(()=>{let e=O(ie({num:i,den:1n},r),h);return k(e.num,e.den,g,_)})();y.push({id:e.id,name:e.name,unit:e.unit,count:t,unitPriceMinor:u,subtotalMinor:k(o.num,o.den,g,_)})};if(e.has_hinges&&t.geometry.hinge_cups&&m>0){let e=re(t,t.geometry.hinge_cups.option_id);e&&S(e,m)}if(e.has_cutout&&t.geometry.facade_cutout){let e=re(t,t.geometry.facade_cutout.option_id);e&&S(e,1)}for(let n of e.extra_option_ids??[]){if(b.has(n))continue;let e=re(t,n);e&&S(e,1)}let C=D(p,v),w=t.rules.oversize_surcharge_pct>0&&c>t.rules.oversize_height_mm,{finalRational:oe,oversizeRational:se}=ae(C,w,E(t.rules.oversize_surcharge_pct,2),t.rules.surcharge_order,r),ce=O(oe,h),F=O(se,h),le=O(p,h),I=O(v,h),ue=k(ce.num,ce.den,g,_),L={num:ce.num*BigInt(o),den:ce.den},R=t.rounding.apply_at===`line_item`?ue*o:k(L.num,L.den,g,_),de=Number(u)/1e6,fe=Number(f)/1e6,z=Math.round(de*n.weight_kg_m2*100)/100,pe=Math.round(z*o*100)/100;return{sku:n.sku,materialName:n.name,category:n.category,hex:n.hex,currency:i,width_mm:s,height_mm:c,quantity:o,actualAreaM2:de,chargeableAreaM2:fe,isOversize:w,hingeCount:m,hasCutout:e.has_cutout,unitWeightKg:z,totalWeightKg:pe,leadTimeDays:n.lead_time_days,materialUnitMinor:k(le.num,le.den,g,_),optionsUnitMinor:k(I.num,I.den,g,_),oversizeUnitMinor:k(F.num,F.den,g,_),unitPriceMinor:ue,lineTotalMinor:R,unitPriceFormatted:A(ue,i),lineTotalFormatted:A(R,i),lineTotalRational:L,optionsBreakdown:y,warnings:l,hasBlockingError:l.some(e=>e.severity===`error`)}}function ce(e,t,n){let r=ne(t,n?.dealerId),i=n?.currency??r?.currency??t.meta.currency_base,a=e.map(e=>se({...e,dealer_id:n?.dealerId===void 0?e.dealer_id:n.dealerId,currency:i},t)),o=a.reduce((e,t)=>e+t.quantity,0),s=Math.round(a.reduce((e,t)=>e+t.actualAreaM2*t.quantity,0)*1e4)/1e4,c=Math.round(a.reduce((e,t)=>e+t.chargeableAreaM2*t.quantity,0)*1e4)/1e4,l=Math.round(a.reduce((e,t)=>e+t.totalWeightKg,0)*100)/100,u=a.reduce((e,t)=>Math.max(e,t.leadTimeDays),0),{mode:d,step_minor_units:f,apply_at:p}=t.rounding,m;if(p===`total`&&a.length>0){let e=a.reduce((e,t)=>D(e,t.lineTotalRational),{num:0n,den:1n});m=k(e.num,e.den,d,f)}else m=a.reduce((e,t)=>e+t.lineTotalMinor,0);let h=0;for(let e of t.rules.volume_discounts??[])c>=e.min_area_m2&&(h=e.discount_pct);let g=0;if(h>0&&m>0){let e=E(h,2);g=k(BigInt(m)*e,N,d,f)}let _=Math.max(0,m-g),v=E(t.rules.min_area_m2,6),y=a.reduce((e,t)=>{let n=BigInt(t.width_mm)*BigInt(t.height_mm);return e+(n>v?n:v)*BigInt(t.quantity)},0n),b=[],x=0,S=t.rules.small_order_threshold_m2??null,C=t.rules.small_order_surcharge??0;a.length>0&&S!==null&&S>0&&C>0&&y<E(S,6)&&(x=oe(C,t,r?.id??null,i),b.push({code:`SMALL_ORDER_SURCHARGE_APPLIED`,severity:`warning`,message:`Заказ менее ${S} м²: добавлена доплата за малый объем +${A(x,i)}.`}));let w=_+x,T=!1,O=0,j=0,M=w,P=t.rules.min_order_total??null;return a.length>0&&P!==null&&P>0&&(j=oe(P,t,r?.id??null,i),w<j&&(T=!0,O=j-w,M=j,b.push({code:`MIN_ORDER_TOTAL_APPLIED`,severity:`warning`,message:`Минимальная сумма заказа ${A(j,i)}: добавлена доплата +${A(O,i)}.`}))),{currency:i,items:a,totalQuantity:o,totalActualAreaM2:s,totalChargeableAreaM2:c,totalWeightKg:l,maxLeadTimeDays:u,subtotalMinor:m,volumeDiscountPct:h,volumeDiscountMinor:g,smallOrderSurchargeMinor:x,minOrderApplied:T,minOrderDeltaMinor:O,minOrderThresholdMinor:j,orderWarnings:b,totalMinor:M,totalFormatted:A(M,i),hasBlockingErrors:a.some(e=>e.hasBlockingError)}}var F=`production-v2.4`,le=`./`;if(typeof document<`u`&&document.currentScript instanceof HTMLScriptElement){let e=document.currentScript.src;e&&(le=e.slice(0,e.lastIndexOf(`/`)+1))}function I(e){let t=e&&e.trim()||le;return t.endsWith(`/`)?t:`${t}/`}function ue(e,t=1500){if(typeof window>`u`){e();return}let n=window;typeof n.requestIdleCallback==`function`?n.requestIdleCallback(e,{timeout:t}):window.setTimeout(e,200)}var L=null,R=!1,de={status:`idle`,loadTimeMs:null,errorMessage:null},fe=new Set;function z(e){de=e;for(let e of fe)e(de)}function pe(e){return fe.add(e),e(de),()=>{fe.delete(e)}}function me(e){if(typeof window<`u`&&window.__EngCalcPdfEngine__)return de.status!==`ready`&&z({status:`ready`,loadTimeMs:de.loadTimeMs??0,errorMessage:null}),Promise.resolve(window.__EngCalcPdfEngine__);if(L)return L;let t=`${I(e)}pdf-engine.iife.js`,n=typeof performance<`u`?performance.now():Date.now();return z({status:`loading`,loadTimeMs:null,errorMessage:null}),L=new Promise((e,r)=>{if(typeof document>`u`){r(Error(`PDF engine can only be loaded in a browser environment`));return}if(document.querySelector(`script[data-eng-calc-pdf-engine="true"]`)&&window.__EngCalcPdfEngine__){z({status:`ready`,loadTimeMs:Math.round((typeof performance<`u`?performance.now():Date.now())-n),errorMessage:null}),e(window.__EngCalcPdfEngine__);return}let i=document.createElement(`script`);i.src=t,i.async=!0,i.dataset.engCalcPdfEngine=`true`,i.onload=()=>{let t=Math.round((typeof performance<`u`?performance.now():Date.now())-n),i=window.__EngCalcPdfEngine__;if(i)z({status:`ready`,loadTimeMs:t,errorMessage:null}),e(i);else{let e=`PDF-движок загружен, но __EngCalcPdfEngine__ не зарегистрирован`;L=null,z({status:`error`,loadTimeMs:t,errorMessage:e}),r(Error(e))}},i.onerror=()=>{let e=`Не удалось загрузить PDF-движок (${t})`;L=null,R=!1,z({status:`error`,loadTimeMs:null,errorMessage:e}),r(Error(e))},document.head.appendChild(i)}),L}function he(e){R||L||(typeof window<`u`&&window.__EngCalcPdfEngine__?z({status:`ready`,loadTimeMs:0,errorMessage:null}):(R=!0,z({status:`scheduled`,loadTimeMs:null,errorMessage:null}),ue(()=>{me(e).catch(()=>{})})))}var ge=`Если файл открылся во встроенном браузере, нажмите ⋯ → «Открыть в Safari», чтобы сохранить PDF.`;function _e(e=typeof navigator<`u`?navigator:{}){let t=e.userAgent??``,n=e.platform??``,r=e.maxTouchPoints??0;return/iPad|iPhone|iPod/i.test(t)||n===`MacIntel`&&r>1}function ve(e=typeof navigator<`u`?navigator:{}){if(_e(e)){if(typeof e.share==`function`&&typeof e.canShare==`function`&&typeof File<`u`)try{let t=new File([new Uint8Array([37,80,68,70])],`probe.pdf`,{type:`application/pdf`});if(e.canShare({files:[t]}))return`ios-web-share`}catch{}return`ios-blob-tab`}return`anchor-download`}function ye(e){let t=URL.createObjectURL(e),n=window.open(t,`_blank`,`noopener`);return window.setTimeout(()=>{URL.revokeObjectURL(t)},6e4),n!==null}async function be(e){let t=e.mode??ve();if(t===`ios-web-share`&&typeof navigator<`u`&&typeof navigator.share==`function`){let t=new File([e.blob],e.filename,{type:`application/pdf`});try{return await navigator.share({files:[t],title:e.title}),{modeUsed:`ios-web-share`,showSafariHint:!1,hintText:null,needsManualAction:!1,reason:null}}catch(t){let n=t instanceof Error?t.name:``;return n===`AbortError`?{modeUsed:`ios-web-share`,showSafariHint:!1,hintText:null,needsManualAction:!1,reason:null}:n===`NotAllowedError`?{modeUsed:`ios-web-share`,showSafariHint:!0,hintText:ge,needsManualAction:!0,reason:`share_not_allowed`}:{modeUsed:`ios-blob-tab`,showSafariHint:!0,hintText:ge,needsManualAction:!0,reason:ye(e.blob)?`ios_tab_fallback`:`popup_blocked`}}}if(t===`ios-blob-tab`){let t=ye(e.blob);return{modeUsed:`ios-blob-tab`,showSafariHint:!0,hintText:ge,needsManualAction:!t,reason:t?`ios_tab_fallback`:`popup_blocked`}}let n=URL.createObjectURL(e.blob),r=document.createElement(`a`);return r.href=n,r.download=e.filename,r.style.display=`none`,document.body.appendChild(r),r.click(),r.remove(),window.setTimeout(()=>{URL.revokeObjectURL(n)},6e4),{modeUsed:`anchor-download`,showSafariHint:!1,hintText:null,needsManualAction:!1,reason:null}}var xe=`production-v2.4`;function Se(e){let t=e.replace(`#`,``);if(t.length!==6)return!1;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255<.45}function Ce(e,t,n=460,r=380){let i=t.materials.find(t=>t.sku.toUpperCase()===e.sku.toUpperCase())??t.materials[0],a=Math.max(50,Math.round(e.width_mm)),o=Math.max(50,Math.round(e.height_mm)),s=n-74-104,c=r-48-64,l=Math.min(s/a,c/o),u=a*l,d=o*l,f=Math.max(32,u),p=Math.max(28,d),m=f>u*1.15||p>d*1.15,h=f/a,g=p/o,_=74+(s-f)/2,v=48+(c-p)/2,y=Se(i.hex),b=y?`#0F172A`:`#1E293B`,x=y?`rgba(255,255,255,0.45)`:`rgba(30,41,59,0.35)`,S=null,C=t.geometry.facade_cutout,w=C?.min_frame_stile_mm??null;if(e.has_cutout&&C){let e=a-C.min_frame_stile_mm*2,t=o-C.min_frame_stile_mm*2;if(a>=C.min_facade_width_for_cutout_mm&&o>=C.min_facade_height_for_cutout_mm&&e>20&&t>20){let n=C.min_frame_stile_mm*h,r=C.min_frame_stile_mm*g,i=e*h,a=t*g,o=`${e}×${t}`,s=i-8,c=a-8,u=e=>o.length*e*.64,d=10.5,f=!1,p=!1;for(let e of[10.5,9.5,8.5])if(u(e)<=s&&e<=c){d=e,f=!1,p=!0;break}if(!p&&a>i){for(let e of[10.5,9.5,8.5])if(u(e)<=c&&e<=s){d=e,f=!0,p=!0;break}}S={x:_+n,y:v+r,w:i,h:a,rx:Math.max(1.5,C.corner_radius_mm*l),label:o,labelFontSize:d,labelRotated:f,showLabel:p}}}let T=[],E=t.geometry.hinge_cups,D=E?.cup_diameter_mm??35,O=E?.edge_inset_mm??22,k=E?.top_bottom_offset_mm??100,A=o>=k*2+20?k:Math.max(15,Math.round(o*.22));if(e.has_hinges&&E){let n=e.hinge_count_override&&e.hinge_count_override>0?Math.trunc(e.hinge_count_override):P(o,t.geometry),r=Math.min(f*.25,Math.max(7,E.edge_inset_mm*h)),i=Math.min(7.5,Math.max(3.5,D/2*l)),a=Math.min(2,Math.max(.6,i*.3));if(S){let e=S.x-_;r=e/2;let t=Math.max(1.8,e*.42);i=Math.min(i,Math.min(t,Math.max(2.5,e*.34))),a=Math.min(2,Math.max(.4,i*.3),Math.max(0,r-i-.5))}else r=Math.max(r,i+1.5);let s=i+2,c=Math.min(p*.22,Math.max(10,E.top_bottom_offset_mm*g)),u=Math.max(s,Math.min(p/2-1,c));if(n===1)T.push({cx:_+r,cy:v+p/2,r:i,crossPad:a});else if(n>=2){let e=v+u,t=v+p-u;for(let o=0;o<n;o++){let s=e+(t-e)*o/(n-1);T.push({cx:_+r,cy:s,r:i,crossPad:a})}}}let j=null;if(T.length>=2){let e=T.length-1,t=Math.max(0,o-2*A),n=Math.round(t/e);j=e===1?String(n):`${e}×${n}`}let M=(e.extra_option_ids??[]).map(e=>t.options.find(t=>t.id===e)).filter(e=>!(!e||e.min_height_mm!=null&&o<e.min_height_mm)),N=M.some(e=>e.id.toLowerCase().includes(`tensioner`)||e.name.toLowerCase().includes(`натяжител`)),ee=M.some(e=>e.id.toLowerCase().includes(`brass_molding`)||e.name.toLowerCase().includes(`молдинг`)),te=M.some(e=>e.id.toLowerCase().includes(`integrated_handle`)||e.name.toLowerCase().includes(`интегрированная ручка`)),ne=M.some(e=>e.id.toLowerCase().includes(`back_edge_paint`)||e.name.toLowerCase().includes(`тыльную сторону`)),re=M.some(e=>e.id.toLowerCase().includes(`patina`)),ie=M.some(e=>e.id.toLowerCase().includes(`milling`)),ae=re||ie,oe=M.some(e=>e.id.toLowerCase().includes(`two_colors`)),se=M.some(e=>e.id.toLowerCase().includes(`high_durability_lacquer`)),ce=null;if(N){let e=Math.max(14,p*.08),t=v+e,n=v+p-e,r,i;if(S){let e=S.x+S.w,t=_+f-e;r=e+t/2,i=Math.min(4,Math.max(2,t*.34))}else if(T.length>0){let e=Math.max(...T.map(e=>e.cx+e.r+e.crossPad));r=Math.min(_+f-6,Math.max(_+f*.66,e+5));let t=Math.max(2,r-e-1.5),n=Math.max(2,_+f-r-1.5);i=Math.min(4.2,Math.max(2.6,f*.1),t,n)}else r=_+f/2,i=Math.min(4.2,Math.max(2.6,f*.1));ce={x:r,yTop:t,yBottom:n,headRadius:i}}let F=[];S&&F.push(`Витрина`),ce&&F.push(`Натяжитель`),ee&&F.push(`Молдинг латунь`),te&&F.push(`Инт. ручка`),re?F.push(`Патина`):ie&&F.push(`Фрезеровка`),oe&&F.push(`2 цвета`),ne&&F.push(`Тыл 100 мм`),se&&F.push(`Лак усил.`);let le=a*o/1e6,I=Math.max(24,v-16),ue=Math.min(n-40,Math.max(40,_+f/2)),L=Math.min(n-64,_+f+18);return{viewWidth:n,viewHeight:r,facadeRect:{x:_,y:v,w:f,h:p},fillHex:i.hex,strokeHex:b,innerStrokeHex:x,isDarkFill:y,hasMillingFrame:ae,hasBrassMolding:ee,hasIntegratedHandle:te,hasBackEdgePaint:ne,cutoutRect:S,cutoutStileMm:w,hinges:T,hingeDiameterMm:D,hingeEdgeInsetMm:O,hingeTopBottomOffsetMm:k,hingeEffOffsetMm:A,hingeStepLabel:j,tensioner:ce,optionTags:F,isSchematicScale:m,widthMm:a,heightMm:o,sku:i.sku,thicknessMm:i.thickness_mm??19,areaM2Text:`${le.toFixed(3)} м²`,topDimY:I,topLabelX:ue,rightDimX:L,isOversize:t.rules.oversize_surcharge_pct>0&&o>t.rules.oversize_height_mm,accentColor:t.meta.branding.accent_color||`#1E40AF`}}function B(e,t,n,r=8,i=3.2){let a=n*Math.PI/180,o=Math.cos(a),s=Math.sin(a),c=e-o*r,l=t-s*r,u=c-s*i,d=l+o*i,f=c+s*i,p=l-o*i;return`${e.toFixed(1)},${t.toFixed(1)} ${u.toFixed(1)},${d.toFixed(1)} ${f.toFixed(1)},${p.toFixed(1)}`}function V(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function we(e,t,n=`#475569`){return`<line x1="${(e-3).toFixed(1)}" y1="${(t+3).toFixed(1)}" x2="${(e+3).toFixed(1)}" y2="${(t-3).toFixed(1)}" stroke="${n}" stroke-width="1" />`}function Te(e){let{facadeRect:t,viewWidth:n,viewHeight:r}=e,i=`#334155`,a=e.isOversize?`#B45309`:V(e.accentColor||`#1E40AF`),o=r-40,s=[];s.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${r}" width="100%" role="img" aria-label="2D чертеж фасада ${e.widthMm} на ${e.heightMm} мм" data-facade-svg="true">`),s.push(`<rect x="1" y="1" width="${n-2}" height="${r-2}" rx="6" fill="#FAFBFA" stroke="#D6DCDB" stroke-width="1" />`);let c=o-4;for(let e=20;e<=n-20;e+=20)s.push(`<line x1="${e}" y1="10" x2="${e}" y2="${c}" stroke="#EEF1F3" stroke-width="0.6" />`);for(let e=20;e<=c;e+=20)s.push(`<line x1="10" y1="${e}" x2="${n-10}" y2="${e}" stroke="#EEF1F3" stroke-width="0.6" />`);s.push(`<line x1="12" y1="${o}" x2="${n-12}" y2="${o}" stroke="#DDE2E1" stroke-width="0.9" />`);let l=e.thicknessMm>=22?8:6,u=n-58;if(s.push(`<g data-part="thickness-profile"><rect x="${u}" y="12" width="${l}" height="22" rx="1" fill="#E8ECEB" stroke="#475569" stroke-width="1" /><line x1="${u+l}" y1="12" x2="${u+l}" y2="34" stroke="${e.strokeHex}" stroke-width="1.6" />`+(e.hasBackEdgePaint?`<line x1="${u}" y1="12" x2="${u}" y2="18" stroke="${a}" stroke-width="2" /><line x1="${u}" y1="28" x2="${u}" y2="34" stroke="${a}" stroke-width="2" />`:``)+`<text x="${u+l+5}" y="22" text-anchor="start" font-family="EngCalcInter, sans-serif" font-size="8.5" font-weight="700" fill="#334155">S=${e.thicknessMm} мм</text>`+(e.hasBackEdgePaint?`<text x="${u+l+5}" y="32" text-anchor="start" font-family="EngCalcInter, sans-serif" font-size="7.5" font-weight="600" fill="${a}">тыл 100</text>`:`<text x="${u+l+5}" y="32" text-anchor="start" font-family="EngCalcInter, sans-serif" font-size="7.5" fill="#64748B">сечение</text>`)+`</g>`),s.push(`<rect x="${(t.x+2.5).toFixed(1)}" y="${(t.y+3).toFixed(1)}" width="${t.w.toFixed(1)}" height="${t.h.toFixed(1)}" rx="1.5" fill="rgba(15,23,42,0.07)" />`),s.push(`<rect x="${t.x.toFixed(1)}" y="${t.y.toFixed(1)}" width="${t.w.toFixed(1)}" height="${t.h.toFixed(1)}" rx="1.5" fill="${V(e.fillHex)}" stroke="${e.strokeHex}" stroke-width="1.7" data-part="facade-panel" />`),e.hasMillingFrame&&t.w>=24&&t.h>=24){let n=e.cutoutRect?e.cutoutRect.x-t.x:null,r=n===null?Math.min(10,t.w*.14,t.h*.12):Math.max(2,Math.min(4.5,n*.35));s.push(`<g data-part="milling-frame"><rect x="${(t.x+r).toFixed(1)}" y="${(t.y+r).toFixed(1)}" width="${(t.w-r*2).toFixed(1)}" height="${(t.h-r*2).toFixed(1)}" rx="1" fill="none" stroke="${e.innerStrokeHex}" stroke-width="1.1" stroke-dasharray="4 3" />`+(!e.cutoutRect&&t.w>=44&&t.h>=44?`<rect x="${(t.x+r+2.5).toFixed(1)}" y="${(t.y+r+2.5).toFixed(1)}" width="${(t.w-(r+2.5)*2).toFixed(1)}" height="${(t.h-(r+2.5)*2).toFixed(1)}" rx="0.8" fill="none" stroke="${e.innerStrokeHex}" stroke-width="0.7" opacity="0.75" />`:``)+`</g>`)}if(e.hasBrassMolding&&t.w>=20&&t.h>=20){let n=e.cutoutRect?e.cutoutRect.x-t.x:null,r=n===null?Math.min(4.5,t.w*.1,t.h*.08):Math.max(1.8,Math.min(3.5,n*.3));s.push(`<rect x="${(t.x+r).toFixed(1)}" y="${(t.y+r).toFixed(1)}" width="${(t.w-r*2).toFixed(1)}" height="${(t.h-r*2).toFixed(1)}" rx="1" fill="none" stroke="#B68D2C" stroke-width="1.6" data-part="brass-molding" />`)}if(e.hasIntegratedHandle&&t.w>=20&&t.h>=24){let n=e.cutoutRect?Math.max(2.5,(e.cutoutRect.y-t.y)*.55):5.5,r=Math.min(5.5,n,Math.max(3,t.h*.025)),i=e.isDarkFill?`rgba(255,255,255,0.5)`:`#475569`;s.push(`<g data-part="integrated-handle"><rect x="${(t.x+1.5).toFixed(1)}" y="${(t.y+1.2).toFixed(1)}" width="${(t.w-3).toFixed(1)}" height="${r.toFixed(1)}" fill="rgba(15,23,42,0.14)" /><line x1="${(t.x+1.5).toFixed(1)}" y1="${(t.y+1.2+r).toFixed(1)}" x2="${(t.x+t.w-1.5).toFixed(1)}" y2="${(t.y+1.2+r).toFixed(1)}" stroke="${i}" stroke-width="1.1" /></g>`)}if(e.cutoutRect){let t=e.cutoutRect;if(s.push(`<rect x="${t.x.toFixed(1)}" y="${t.y.toFixed(1)}" width="${t.w.toFixed(1)}" height="${t.h.toFixed(1)}" rx="${t.rx.toFixed(1)}" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.35" data-part="showcase-cutout" />`),t.w>14&&t.h>14&&s.push(`<line x1="${(t.x+t.w*.2).toFixed(1)}" y1="${(t.y+t.h*.78).toFixed(1)}" x2="${(t.x+t.w*.78).toFixed(1)}" y2="${(t.y+t.h*.2).toFixed(1)}" stroke="#38BDF8" stroke-width="1" opacity="0.6" />`,`<line x1="${(t.x+t.w*.35).toFixed(1)}" y1="${(t.y+t.h*.85).toFixed(1)}" x2="${(t.x+t.w*.85).toFixed(1)}" y2="${(t.y+t.h*.35).toFixed(1)}" stroke="#38BDF8" stroke-width="0.85" opacity="0.45" />`),t.showLabel){let e=t.x+t.w/2,n=t.y+t.h/2,r=t.labelRotated?` transform="rotate(-90 ${e.toFixed(1)} ${n.toFixed(1)})"`:``;s.push(`<text x="${e.toFixed(1)}" y="${n.toFixed(1)}"${r} text-anchor="middle" dominant-baseline="central" font-family="EngCalcInter, sans-serif" font-size="${t.labelFontSize}" font-weight="700" fill="#0369A1" data-part="cutout-label">${V(t.label)}</text>`)}}for(let t of e.hinges){let e=t.r+t.crossPad;s.push(`<g data-part="hinge-cup"><circle cx="${t.cx.toFixed(1)}" cy="${t.cy.toFixed(1)}" r="${t.r.toFixed(1)}" fill="#FFFFFF" fill-opacity="0.92" stroke="${a}" stroke-width="1.2" /><line x1="${(t.cx-e).toFixed(1)}" y1="${t.cy.toFixed(1)}" x2="${(t.cx+e).toFixed(1)}" y2="${t.cy.toFixed(1)}" stroke="${a}" stroke-width="0.75" /><line x1="${t.cx.toFixed(1)}" y1="${(t.cy-e).toFixed(1)}" x2="${t.cx.toFixed(1)}" y2="${(t.cy+e).toFixed(1)}" stroke="${a}" stroke-width="0.75" /></g>`)}if(e.tensioner){let t=e.tensioner,r=t.headRadius,i=r*.55,o=t.yTop+r,c=t.yBottom-r,l=Math.min(1.4,r*.45);s.push(`<g data-part="tensioner"><line x1="${(t.x-l).toFixed(1)}" y1="${o.toFixed(1)}" x2="${(t.x-l).toFixed(1)}" y2="${c.toFixed(1)}" stroke="#334155" stroke-width="0.9" stroke-dasharray="5 3" /><line x1="${(t.x+l).toFixed(1)}" y1="${o.toFixed(1)}" x2="${(t.x+l).toFixed(1)}" y2="${c.toFixed(1)}" stroke="#334155" stroke-width="0.9" stroke-dasharray="5 3" /><line x1="${t.x.toFixed(1)}" y1="${o.toFixed(1)}" x2="${t.x.toFixed(1)}" y2="${c.toFixed(1)}" stroke="${a}" stroke-width="0.95" stroke-dasharray="8 3 2 3" /><circle cx="${t.x.toFixed(1)}" cy="${t.yTop.toFixed(1)}" r="${r.toFixed(1)}" fill="#FFFFFF" stroke="#334155" stroke-width="1.2" /><line x1="${(t.x-i).toFixed(1)}" y1="${t.yTop.toFixed(1)}" x2="${(t.x+i).toFixed(1)}" y2="${t.yTop.toFixed(1)}" stroke="#334155" stroke-width="0.85" /><line x1="${t.x.toFixed(1)}" y1="${(t.yTop-i).toFixed(1)}" x2="${t.x.toFixed(1)}" y2="${(t.yTop+i).toFixed(1)}" stroke="#334155" stroke-width="0.85" /><circle cx="${t.x.toFixed(1)}" cy="${t.yBottom.toFixed(1)}" r="${r.toFixed(1)}" fill="#FFFFFF" stroke="#334155" stroke-width="1.2" /><line x1="${(t.x-i).toFixed(1)}" y1="${t.yBottom.toFixed(1)}" x2="${(t.x+i).toFixed(1)}" y2="${t.yBottom.toFixed(1)}" stroke="#334155" stroke-width="0.85" /><line x1="${t.x.toFixed(1)}" y1="${(t.yBottom-i).toFixed(1)}" x2="${t.x.toFixed(1)}" y2="${(t.yBottom+i).toFixed(1)}" stroke="#334155" stroke-width="0.85" /></g>`);let u=Math.min(n-56,e.rightDimX+10),d=u+3,f=d+86>n-6;s.push(`<g data-part="tensioner-callout"><line x1="${(t.x+r+.5).toFixed(1)}" y1="${t.yTop.toFixed(1)}" x2="${u.toFixed(1)}" y2="${t.yTop.toFixed(1)}" stroke="#64748B" stroke-width="0.8" stroke-dasharray="2 2" />`+(f?`<text x="${d.toFixed(1)}" y="${(t.yTop-3).toFixed(1)}" text-anchor="start" dominant-baseline="central" font-family="EngCalcInter, sans-serif" font-size="8.5" font-weight="600" fill="#334155">Натяжитель</text><text x="${d.toFixed(1)}" y="${(t.yTop+7).toFixed(1)}" text-anchor="start" dominant-baseline="central" font-family="EngCalcInter, sans-serif" font-size="8" fill="#64748B">(тыл)</text>`:`<text x="${d.toFixed(1)}" y="${t.yTop.toFixed(1)}" text-anchor="start" dominant-baseline="central" font-family="EngCalcInter, sans-serif" font-size="8.5" font-weight="600" fill="#334155">Натяжитель (тыл)</text>`)+`</g>`)}let d=t.x-20,f=e.hinges.length>0&&d<96;if(e.hinges.length>0){let n=e.hinges[0],r=e.hinges[e.hinges.length-1],i=[];i.push(`<line x1="${d.toFixed(1)}" y1="${t.y.toFixed(1)}" x2="${d.toFixed(1)}" y2="${(t.y+t.h).toFixed(1)}" stroke="#64748B" stroke-width="0.85" />`),i.push(`<line x1="${(t.x-3).toFixed(1)}" y1="${t.y.toFixed(1)}" x2="${(d-4).toFixed(1)}" y2="${t.y.toFixed(1)}" stroke="#94A3B8" stroke-width="0.75" />`,`<line x1="${(t.x-3).toFixed(1)}" y1="${(t.y+t.h).toFixed(1)}" x2="${(d-4).toFixed(1)}" y2="${(t.y+t.h).toFixed(1)}" stroke="#94A3B8" stroke-width="0.75" />`,we(d,t.y),we(d,t.y+t.h));for(let n of e.hinges)i.push(`<line x1="${(t.x-3).toFixed(1)}" y1="${n.cy.toFixed(1)}" x2="${(d-4).toFixed(1)}" y2="${n.cy.toFixed(1)}" stroke="#94A3B8" stroke-width="0.75" />`,we(d,n.cy));let c=n.cy-t.y,l=r.cy-n.cy,u=t.y+t.h-r.cy,p=d-6;if(c>=9.5){let n=t.y+c/2;i.push(`<text x="${p.toFixed(1)}" y="${n.toFixed(1)}" text-anchor="end" dominant-baseline="central" font-family="EngCalcInter, sans-serif" font-size="8.5" fill="#475569">${e.hingeEffOffsetMm}</text>`)}if(e.hingeStepLabel&&l>=18){let t=(n.cy+r.cy)/2;i.push(`<text x="${p.toFixed(1)}" y="${t.toFixed(1)}" text-anchor="end" dominant-baseline="central" font-family="EngCalcInter, sans-serif" font-size="8.5" font-weight="600" fill="#334155">${V(e.hingeStepLabel)}</text>`)}if(e.hinges.length>=2&&u>=9.5&&l>=24){let t=r.cy+u/2;i.push(`<text x="${p.toFixed(1)}" y="${t.toFixed(1)}" text-anchor="end" dominant-baseline="central" font-family="EngCalcInter, sans-serif" font-size="8.5" fill="#475569">${e.hingeEffOffsetMm}</text>`)}let m=`∅${e.hingeDiameterMm} · K${e.hingeEdgeInsetMm}`;if(f){let e=Math.min(o-8,t.y+t.h+13);i.push(`<text x="${t.x.toFixed(1)}" y="${e.toFixed(1)}" text-anchor="start" dominant-baseline="central" font-family="EngCalcInter, sans-serif" font-size="8.5" font-weight="600" fill="${a}">${V(m)}</text>`)}else{let e=Math.max(t.y+13,n.cy),r=d-28;i.push(`<line x1="${(d-4).toFixed(1)}" y1="${n.cy.toFixed(1)}" x2="${r.toFixed(1)}" y2="${e.toFixed(1)}" stroke="#94A3B8" stroke-width="0.75" stroke-dasharray="2 2" />`,`<text x="${(r-3).toFixed(1)}" y="${e.toFixed(1)}" text-anchor="end" dominant-baseline="central" font-family="EngCalcInter, sans-serif" font-size="8.5" font-weight="600" fill="${a}">${V(m)}</text>`)}s.push(`<g data-part="hinge-chain">${i.join(``)}</g>`)}if(e.cutoutRect&&e.cutoutStileMm!==null){let n=Math.min(o-8,t.y+t.h+13),r=`рамка ${e.cutoutStileMm} мм`;f?t.w>=115&&s.push(`<text x="${(t.x+t.w).toFixed(1)}" y="${n.toFixed(1)}" text-anchor="end" dominant-baseline="central" font-family="EngCalcInter, sans-serif" font-size="8.5" fill="#0369A1" data-part="frame-stile-label">${V(r)}</text>`):s.push(`<text x="${(t.x+t.w/2).toFixed(1)}" y="${n.toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-family="EngCalcInter, sans-serif" font-size="8.5" fill="#0369A1" data-part="frame-stile-label">${V(r)}</text>`)}let p=e.topDimY,m=Math.min(8,t.w*.35);s.push(`<line x1="${t.x.toFixed(1)}" y1="${(t.y-3).toFixed(1)}" x2="${t.x.toFixed(1)}" y2="${(p-4).toFixed(1)}" stroke="#94A3B8" stroke-width="0.9" />`,`<line x1="${(t.x+t.w).toFixed(1)}" y1="${(t.y-3).toFixed(1)}" x2="${(t.x+t.w).toFixed(1)}" y2="${(p-4).toFixed(1)}" stroke="#94A3B8" stroke-width="0.9" />`,`<line x1="${t.x.toFixed(1)}" y1="${p.toFixed(1)}" x2="${(t.x+t.w).toFixed(1)}" y2="${p.toFixed(1)}" stroke="${i}" stroke-width="1.1" />`,`<polygon points="${B(t.x,p,180,m)}" fill="${i}" />`,`<polygon points="${B(t.x+t.w,p,0,m)}" fill="${i}" />`,`<text x="${e.topLabelX.toFixed(1)}" y="${(p-6).toFixed(1)}" text-anchor="middle" font-family="EngCalcInter, sans-serif" font-size="12" font-weight="700" fill="#171C1B" data-dim="width">${e.widthMm} мм</text>`);let h=e.rightDimX,g=Math.min(8,t.h*.35);s.push(`<line x1="${(t.x+t.w+3).toFixed(1)}" y1="${t.y.toFixed(1)}" x2="${(h+4).toFixed(1)}" y2="${t.y.toFixed(1)}" stroke="#94A3B8" stroke-width="0.9" />`,`<line x1="${(t.x+t.w+3).toFixed(1)}" y1="${(t.y+t.h).toFixed(1)}" x2="${(h+4).toFixed(1)}" y2="${(t.y+t.h).toFixed(1)}" stroke="#94A3B8" stroke-width="0.9" />`,`<line x1="${h.toFixed(1)}" y1="${t.y.toFixed(1)}" x2="${h.toFixed(1)}" y2="${(t.y+t.h).toFixed(1)}" stroke="${a}" stroke-width="1.1" />`,`<polygon points="${B(h,t.y,-90,g)}" fill="${a}" />`,`<polygon points="${B(h,t.y+t.h,90,g)}" fill="${a}" />`,`<text x="${(h+7).toFixed(1)}" y="${(t.y+t.h/2+4).toFixed(1)}" text-anchor="start" font-family="EngCalcInter, sans-serif" font-size="12" font-weight="700" fill="${a}" data-dim="height">${e.heightMm} мм</text>`);let _=e.hinges.length>0?` · Петли: ${e.hinges.length}×∅${e.hingeDiameterMm}`:``,v=e.isSchematicScale?` · (усл.)`:``,y=`${e.sku} · S=${e.thicknessMm} мм · ${e.areaM2Text}${_}${v}`,b=e.optionTags.length>0,x=b?r-24:r-16;if(s.push(`<text x="${(n/2).toFixed(1)}" y="${x.toFixed(1)}" text-anchor="middle" font-family="EngCalcInter, sans-serif" font-size="10.5" font-weight="600" fill="#334155">${V(y)}</text>`),b){let t=e.optionTags.join(` · `),i=t.length>72?8:t.length>56?8.8:9.5;s.push(`<text x="${(n/2).toFixed(1)}" y="${(r-10).toFixed(1)}" text-anchor="middle" font-family="EngCalcInter, sans-serif" font-size="${i}" fill="#55605D">${V(t)}</text>`)}return s.push(`</svg>`),s.join(``)}function H(e,t,n,r,i,a=8,o=3.2){let s=r*Math.PI/180,c=Math.cos(s),l=Math.sin(s),u=t-c*a,d=n-l*a;e.save(),e.fillStyle=i,e.beginPath(),e.moveTo(t,n),e.lineTo(u-l*o,d+c*o),e.lineTo(u+l*o,d-c*o),e.closePath(),e.fill(),e.restore()}function Ee(e,t,n,r=`#475569`){e.save(),e.strokeStyle=r,e.lineWidth=1,e.beginPath(),e.moveTo(t-3,n+3),e.lineTo(t+3,n-3),e.stroke(),e.restore()}async function De(e){if(typeof document>`u`)throw Error(`Canvas rendering requires a browser DOM`);if(`fonts`in document&&typeof document.fonts.load==`function`)try{await Promise.all([document.fonts.load(`12px EngCalcInter`),document.fonts.load(`700 12px EngCalcInter`)])}catch{}let t=e.viewWidth,n=e.viewHeight,r=document.createElement(`canvas`);r.width=t*2,r.height=n*2;let i=r.getContext(`2d`);if(!i)throw Error(`Could not acquire 2D canvas context`);i.scale(2,2);let a=e.facadeRect,o=`#334155`,s=e.isOversize?`#B45309`:e.accentColor||`#1E40AF`,c=n-40;i.fillStyle=`#FAFBFA`,i.fillRect(0,0,t,n),i.strokeStyle=`#D6DCDB`,i.lineWidth=1,i.strokeRect(.5,.5,t-1,n-1);let l=c-4;i.strokeStyle=`#EEF1F3`,i.lineWidth=.6,i.beginPath();for(let e=20;e<=t-20;e+=20)i.moveTo(e,10),i.lineTo(e,l);for(let e=20;e<=l;e+=20)i.moveTo(10,e),i.lineTo(t-10,e);i.stroke(),i.strokeStyle=`#DDE2E1`,i.lineWidth=.9,i.beginPath(),i.moveTo(12,c),i.lineTo(t-12,c),i.stroke();let u=e.thicknessMm>=22?8:6,d=t-58;if(i.fillStyle=`#E8ECEB`,i.fillRect(d,12,u,22),i.strokeStyle=`#475569`,i.lineWidth=1,i.strokeRect(d,12,u,22),i.strokeStyle=e.strokeHex,i.lineWidth=1.6,i.beginPath(),i.moveTo(d+u,12),i.lineTo(d+u,34),i.stroke(),e.hasBackEdgePaint&&(i.strokeStyle=s,i.lineWidth=2,i.beginPath(),i.moveTo(d,12),i.lineTo(d,18),i.moveTo(d,28),i.lineTo(d,34),i.stroke()),i.textAlign=`left`,i.textBaseline=`alphabetic`,i.fillStyle=`#334155`,i.font=`700 8.5px EngCalcInter, sans-serif`,i.fillText(`S=${e.thicknessMm} мм`,d+u+5,22),e.hasBackEdgePaint?(i.fillStyle=s,i.font=`600 7.5px EngCalcInter, sans-serif`,i.fillText(`тыл 100`,d+u+5,32)):(i.fillStyle=`#64748B`,i.font=`400 7.5px EngCalcInter, sans-serif`,i.fillText(`сечение`,d+u+5,32)),i.fillStyle=`rgba(15,23,42,0.07)`,i.fillRect(a.x+2.5,a.y+3,a.w,a.h),i.fillStyle=e.fillHex,i.fillRect(a.x,a.y,a.w,a.h),i.strokeStyle=e.strokeHex,i.lineWidth=1.7,i.strokeRect(a.x,a.y,a.w,a.h),e.hasMillingFrame&&a.w>=24&&a.h>=24){let t=e.cutoutRect?e.cutoutRect.x-a.x:null,n=t===null?Math.min(10,a.w*.14,a.h*.12):Math.max(2,Math.min(4.5,t*.35));i.save(),i.setLineDash([4,3]),i.strokeStyle=e.innerStrokeHex,i.lineWidth=1.1,i.strokeRect(a.x+n,a.y+n,a.w-n*2,a.h-n*2),!e.cutoutRect&&a.w>=44&&a.h>=44&&(i.setLineDash([]),i.lineWidth=.7,i.globalAlpha=.75,i.strokeRect(a.x+n+2.5,a.y+n+2.5,a.w-(n+2.5)*2,a.h-(n+2.5)*2)),i.restore()}if(e.hasBrassMolding&&a.w>=20&&a.h>=20){let t=e.cutoutRect?e.cutoutRect.x-a.x:null,n=t===null?Math.min(4.5,a.w*.1,a.h*.08):Math.max(1.8,Math.min(3.5,t*.3));i.save(),i.strokeStyle=`#B68D2C`,i.lineWidth=1.6,i.strokeRect(a.x+n,a.y+n,a.w-n*2,a.h-n*2),i.restore()}if(e.hasIntegratedHandle&&a.w>=20&&a.h>=24){let t=e.cutoutRect?Math.max(2.5,(e.cutoutRect.y-a.y)*.55):5.5,n=Math.min(5.5,t,Math.max(3,a.h*.025)),r=e.isDarkFill?`rgba(255,255,255,0.5)`:`#475569`;i.save(),i.fillStyle=`rgba(15,23,42,0.14)`,i.fillRect(a.x+1.5,a.y+1.2,a.w-3,n),i.strokeStyle=r,i.lineWidth=1.1,i.beginPath(),i.moveTo(a.x+1.5,a.y+1.2+n),i.lineTo(a.x+a.w-1.5,a.y+1.2+n),i.stroke(),i.restore()}if(e.cutoutRect){let t=e.cutoutRect;if(i.fillStyle=`#E0F2FE`,i.fillRect(t.x,t.y,t.w,t.h),i.strokeStyle=`#0284C7`,i.lineWidth=1.35,i.strokeRect(t.x,t.y,t.w,t.h),t.w>14&&t.h>14&&(i.strokeStyle=`rgba(56, 189, 248, 0.6)`,i.lineWidth=1,i.beginPath(),i.moveTo(t.x+t.w*.2,t.y+t.h*.78),i.lineTo(t.x+t.w*.78,t.y+t.h*.2),i.stroke(),i.strokeStyle=`rgba(56, 189, 248, 0.45)`,i.lineWidth=.85,i.beginPath(),i.moveTo(t.x+t.w*.35,t.y+t.h*.85),i.lineTo(t.x+t.w*.85,t.y+t.h*.35),i.stroke()),t.showLabel){i.save(),i.fillStyle=`#0369A1`,i.font=`700 ${t.labelFontSize}px EngCalcInter, sans-serif`,i.textAlign=`center`,i.textBaseline=`middle`;let e=t.x+t.w/2,n=t.y+t.h/2;t.labelRotated?(i.translate(e,n),i.rotate(-Math.PI/2),i.fillText(t.label,0,0)):i.fillText(t.label,e,n),i.restore()}}for(let t of e.hinges){let e=t.r+t.crossPad;i.fillStyle=`rgba(255,255,255,0.92)`,i.strokeStyle=s,i.lineWidth=1.2,i.beginPath(),i.arc(t.cx,t.cy,t.r,0,Math.PI*2),i.fill(),i.stroke(),i.lineWidth=.75,i.beginPath(),i.moveTo(t.cx-e,t.cy),i.lineTo(t.cx+e,t.cy),i.moveTo(t.cx,t.cy-e),i.lineTo(t.cx,t.cy+e),i.stroke()}if(e.tensioner){let n=e.tensioner,r=n.headRadius,a=r*.55,o=n.yTop+r,c=n.yBottom-r,l=Math.min(1.4,r*.45);i.save(),i.strokeStyle=`#334155`,i.lineWidth=.9,i.setLineDash([5,3]),i.beginPath(),i.moveTo(n.x-l,o),i.lineTo(n.x-l,c),i.moveTo(n.x+l,o),i.lineTo(n.x+l,c),i.stroke(),i.strokeStyle=s,i.lineWidth=.95,i.setLineDash([8,3,2,3]),i.beginPath(),i.moveTo(n.x,o),i.lineTo(n.x,c),i.stroke(),i.setLineDash([]);for(let e of[n.yTop,n.yBottom])i.fillStyle=`#FFFFFF`,i.strokeStyle=`#334155`,i.lineWidth=1.2,i.beginPath(),i.arc(n.x,e,r,0,Math.PI*2),i.fill(),i.stroke(),i.lineWidth=.85,i.beginPath(),i.moveTo(n.x-a,e),i.lineTo(n.x+a,e),i.moveTo(n.x,e-a),i.lineTo(n.x,e+a),i.stroke();let u=Math.min(t-56,e.rightDimX+10),d=u+3,f=d+86>t-6;i.strokeStyle=`#64748B`,i.lineWidth=.8,i.setLineDash([2,2]),i.beginPath(),i.moveTo(n.x+r+.5,n.yTop),i.lineTo(u,n.yTop),i.stroke(),i.setLineDash([]),i.textAlign=`left`,i.textBaseline=`middle`,f?(i.fillStyle=`#334155`,i.font=`600 8.5px EngCalcInter, sans-serif`,i.fillText(`Натяжитель`,d,n.yTop-3),i.fillStyle=`#64748B`,i.font=`400 8px EngCalcInter, sans-serif`,i.fillText(`(тыл)`,d,n.yTop+7)):(i.fillStyle=`#334155`,i.font=`600 8.5px EngCalcInter, sans-serif`,i.fillText(`Натяжитель (тыл)`,d,n.yTop)),i.restore()}let f=a.x-20,p=e.hinges.length>0&&f<96;if(e.hinges.length>0){let t=e.hinges[0],n=e.hinges[e.hinges.length-1];i.save(),i.strokeStyle=`#64748B`,i.lineWidth=.85,i.beginPath(),i.moveTo(f,a.y),i.lineTo(f,a.y+a.h),i.stroke(),i.strokeStyle=`#94A3B8`,i.lineWidth=.75,i.beginPath(),i.moveTo(a.x-3,a.y),i.lineTo(f-4,a.y),i.moveTo(a.x-3,a.y+a.h),i.lineTo(f-4,a.y+a.h);for(let t of e.hinges)i.moveTo(a.x-3,t.cy),i.lineTo(f-4,t.cy);i.stroke(),Ee(i,f,a.y),Ee(i,f,a.y+a.h);for(let t of e.hinges)Ee(i,f,t.cy);let r=t.cy-a.y,o=n.cy-t.cy,l=a.y+a.h-n.cy,u=f-6;i.textAlign=`right`,i.textBaseline=`middle`,r>=9.5&&(i.fillStyle=`#475569`,i.font=`400 8.5px EngCalcInter, sans-serif`,i.fillText(String(e.hingeEffOffsetMm),u,a.y+r/2)),e.hingeStepLabel&&o>=18&&(i.fillStyle=`#334155`,i.font=`600 8.5px EngCalcInter, sans-serif`,i.fillText(e.hingeStepLabel,u,(t.cy+n.cy)/2)),e.hinges.length>=2&&l>=9.5&&o>=24&&(i.fillStyle=`#475569`,i.font=`400 8.5px EngCalcInter, sans-serif`,i.fillText(String(e.hingeEffOffsetMm),u,n.cy+l/2));let d=`∅${e.hingeDiameterMm} · K${e.hingeEdgeInsetMm}`;if(p){let e=Math.min(c-8,a.y+a.h+13);i.fillStyle=s,i.font=`600 8.5px EngCalcInter, sans-serif`,i.textAlign=`left`,i.fillText(d,a.x,e)}else{let e=Math.max(a.y+13,t.cy),n=f-28;i.strokeStyle=`#94A3B8`,i.lineWidth=.75,i.setLineDash([2,2]),i.beginPath(),i.moveTo(f-4,t.cy),i.lineTo(n,e),i.stroke(),i.setLineDash([]),i.fillStyle=s,i.font=`600 8.5px EngCalcInter, sans-serif`,i.textAlign=`right`,i.fillText(d,n-3,e)}i.restore()}if(e.cutoutRect&&e.cutoutStileMm!==null){let t=Math.min(c-8,a.y+a.h+13),n=`рамка ${e.cutoutStileMm} мм`;i.save(),i.fillStyle=`#0369A1`,i.font=`400 8.5px EngCalcInter, sans-serif`,i.textBaseline=`middle`,p?a.w>=115&&(i.textAlign=`right`,i.fillText(n,a.x+a.w,t)):(i.textAlign=`center`,i.fillText(n,a.x+a.w/2,t)),i.restore()}let m=e.topDimY,h=Math.min(8,a.w*.35);i.strokeStyle=`#94A3B8`,i.lineWidth=.9,i.beginPath(),i.moveTo(a.x,a.y-3),i.lineTo(a.x,m-4),i.moveTo(a.x+a.w,a.y-3),i.lineTo(a.x+a.w,m-4),i.stroke(),i.strokeStyle=o,i.lineWidth=1.1,i.beginPath(),i.moveTo(a.x,m),i.lineTo(a.x+a.w,m),i.stroke(),H(i,a.x,m,180,o,h),H(i,a.x+a.w,m,0,o,h),i.fillStyle=`#171C1B`,i.font=`700 12px EngCalcInter, sans-serif`,i.textAlign=`center`,i.textBaseline=`bottom`,i.fillText(`${e.widthMm} мм`,e.topLabelX,m-5);let g=e.rightDimX,_=Math.min(8,a.h*.35);i.strokeStyle=`#94A3B8`,i.lineWidth=.9,i.beginPath(),i.moveTo(a.x+a.w+3,a.y),i.lineTo(g+4,a.y),i.moveTo(a.x+a.w+3,a.y+a.h),i.lineTo(g+4,a.y+a.h),i.stroke(),i.strokeStyle=s,i.lineWidth=1.1,i.beginPath(),i.moveTo(g,a.y),i.lineTo(g,a.y+a.h),i.stroke(),H(i,g,a.y,-90,s,_),H(i,g,a.y+a.h,90,s,_),i.fillStyle=s,i.font=`700 12px EngCalcInter, sans-serif`,i.textAlign=`left`,i.textBaseline=`middle`,i.fillText(`${e.heightMm} мм`,g+7,a.y+a.h/2);let v=e.hinges.length>0?` · Петли: ${e.hinges.length}×∅${e.hingeDiameterMm}`:``,y=e.isSchematicScale?` · (усл.)`:``,b=`${e.sku} · S=${e.thicknessMm} мм · ${e.areaM2Text}${v}${y}`,x=e.optionTags.length>0,S=x?n-24:n-16;if(i.fillStyle=`#334155`,i.font=`600 10.5px EngCalcInter, sans-serif`,i.textAlign=`center`,i.textBaseline=`alphabetic`,i.fillText(b,t/2,S),x){let r=e.optionTags.join(` · `),a=r.length>72?8:r.length>56?8.8:9.5;i.fillStyle=`#55605D`,i.font=`400 ${a}px EngCalcInter, sans-serif`,i.fillText(r,t/2,n-10)}return r.toDataURL(`image/png`)}var U=`production-v2.4`,W,Oe,G,K,ke,Ae,je,Me,Ne,Pe,Fe=Symbol.for(`pv`),Ie={},Le=[],Re=/^m(i|n|o|s|text|space)$/,ze=Array.isArray,Be=Le.slice,Ve=Object.assign;function He(e){e&&e.parentNode&&e.remove()}function Ue(e,t,n){var r,i,a,o={},s=arguments.length;for(a in t)a==`key`?r=t[a]:a==`ref`&&typeof e!=`function`?i=t[a]:o[a]=t[a];return s>2&&(o.children=s>3?Be.call(arguments,2):n),We(e,o,r,i,null)}function We(e,t,n,r,i){var a={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Fe,__v:i||++Oe,__i:-1,__u:0};return!i&&W.vnode&&W.vnode(a),a}function Ge(e){return e.children}function q(e,t){this.props=e,this.context=t,this.__g=0}function J(e,t){if(t!=null){for(var n;t<e.__k.length;t++)if((n=e.__k[t])&&n.__e)return n.__e;if(typeof e.type!=`function`||e.props.__P)return null}return e.__&&J(e.__,e.__i+1)}function Ke(e){(8&e.__g||(e.__g|=8,G.push(e),ke++))&&K==W.debounceRendering||((K=W.debounceRendering)||queueMicrotask)(qe)}function qe(){try{for(var e,t,n,r,i,a,o,s=1;G.length;)if(W.__k&&W.__k(),G.length>s&&G.sort(Ae),e=G.shift(),s=G.length,e&&8&e.__g&&(i=e.__P)&&(r=(t=e.__v).__e,a=[],o=[],(n=Ve({constructor:Fe},t)).__v=t.__v+1,W.vnode&&W.vnode(n),tt(i,n,t,e.__n,i.namespaceURI,32&t.__u?[r]:null,a,r||J(t),32&t.__u,o),n.__v=t.__v,n.__.__k[n.__i]=n,it(a,n,o),t.__=t.__e=null,n.__e!=r))for(;(n=n.__)&&n.__c&&!n.props.__P;)n.__e=null,n.__k.some(function(e){return e&&(n.__e=e.__e)})}finally{(ke=G.length)&&(K||queueMicrotask)(qe)}}function Je(e,t,n,r,i,a,o,s,c,l,u){var d,f,p,m,h,g,_,v=r.__k||Le;for(ze(t)||(t=[t]),c=Ye(n,t,v,c,g=t.length),d=0;d<g;d++)(p=n.__k[d])!=null&&(f=~p.__i&&v[p.__i]||Ie,p.__i=d,_=tt(e,p,f,i,a,o,s,c,l,u),m=p.__e,(f.ref!=p.ref||8&f.__u)&&(f.ref&&ot(f.ref,null,p,f),p.ref&&u.push(p.ref,p.__c||m,p)),h||=m,!(4&p.__u)||p.__v&&c&&c==f.__e&&typeof p.type==`function`?typeof p.type==`function`&&_!==void 0?c=_:m&&(c=m.nextSibling):c=Xe(p,c,e,!f.__v),f.__&&(f.__=f.__e=null),p.__u&=-21);return n.__e=h,c}function Ye(e,t,n,r,i){var a,o,s,c,l,u,d,f,p,m=n.length,h=m,g=0,_=0,v=e.__k=Array(i);for(a=0;a<i;a++)(o=t[a])!=null&&typeof o!=`boolean`&&typeof o!=`function`?(typeof o!=`object`||o.constructor===String?o=v[a]=We(null,o):ze(o)?o=v[a]=We(Ge,{children:o}):o.constructor===Fe&&o.__b?o=v[a]=We(o.type,o.props,o.key,o.ref,o.__v):v[a]=o,c=a+g,o.__=e,o.__b=e.__b+1,s=null,~(l=o.__i=Ze(o,n,c,h))&&(h--,(s=n[l])&&(s.__u|=2)),s&&s.__v?(o.__u|=16,l==c-1?g--:l==c+1?g++:l!=c&&(l>c?g--:g++,_=1)):(~l||(i>m?g--:i<m&&g++),typeof o.type!=`function`&&(o.__u|=4))):v[a]=null;if(_){for(u=[],d=[],a=0;a<i;a++)if((o=v[a])&&16&o.__u){for(g=0,f=u.length;g<f;)u[p=g+f>>1]<o.__i?g=p+1:f=p;u[g]=o.__i,d[a]=g+1}for(g=u.length;a--;)d[a]&&(d[a]==g?g--:v[a].__u|=4)}if(h)for(a=0;a<m;a++)!(s=n[a])||2&s.__u||(s.__e==r&&(r=J(s)),st(s,s));return r}function Xe(e,t,n,r){var i,a,o,s,c;if(typeof e.type==`function`){if(e.props.__P)return t;if(i=e.__k)for(a=0;a<i.length;a++)(o=i[a])&&(o.__=e,t=Xe(o,t,n,!1));return t}for(t&&!t.parentNode&&(t=J(e))&&!t.parentNode&&(t=null),s=e.__e,c=t;c&&c.nodeType==8;)c=c.nextSibling;for(s!=c&&(!r&&n.moveBefore&&s.parentNode?n.moveBefore(s,t):n.insertBefore(s,t||null)),t=s;(t&&=t.nextSibling)&&t.nodeType==8&&!t.data.startsWith(`$s`););return t}function Ze(e,t,n,r){var i,a=e.key,o=e.type,s=t[n],c=s&&!(2&s.__u);if(s===null&&a==null||c&&a==s.key&&o==s.type)return n;if(r>+!!c){for(i=n-1;i>=0;i--)if((s=t[i])&&!(2&s.__u)&&a==s.key&&o==s.type)return i;for(i=n+1;i<t.length;i++)if((s=t[i])&&!(2&s.__u)&&a==s.key&&o==s.type)return i}return-1}function Qe(e,t,n){n??=``,t[0]==`-`?e.setProperty(t,n):e[t]=n}function $e(e,t,n,r,i){var a,o;if(t==`style`){if(typeof n==`string`)e.style.cssText=n;else{if(typeof r==`string`&&(e.style.cssText=r=``),r)for(t in r)n&&t in n||Qe(e.style,t);if(n)for(t in n)r&&n[t]===r[t]||Qe(e.style,t,n[t])}}else if(t[0]==`o`&&t[1]==`n`)typeof n!=`function`&&(n=null),(e.__e||={})[t]=n,n&&typeof r==`function`||(o=Pe[t]||(Pe[t]=et(t)),(e.__a||={})[t]=Ne,a=t!=(t=t.replace(Me,`$1`)),(t=t.slice(2))[0]<`a`&&(t=t.toLowerCase()),n?e.addEventListener(t,o,a):e.removeEventListener(t,o,a));else{if(i==`http://www.w3.org/2000/svg`)t=t.replace(/xlink(H|:h)/,`h`).replace(/sName$/,`s`);else if(t!=`width`&&t!=`height`&&t!=`href`&&t!=`list`&&t!=`form`&&t!=`tabIndex`&&t!=`download`&&t!=`rowSpan`&&t!=`colSpan`&&t!=`role`&&t!=`popover`&&t in e)try{e[t]=n??``;return}catch{}if(typeof n==`function`)return;n==null||!1===n&&t[4]!=`-`?e.removeAttribute(t):e.setAttribute(t,t==`popover`&&n==1?``:n)}}function et(e){return function(t){var n=this.__e;if(n){if(n=n[e],t[je]==null)t[je]=Ne++;else if(t[je]<this.__a[e])return;return n(W.event?W.event(t):t)}}}function tt(e,t,n,r,i,a,o,s,c,l){var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O=t.type;if(t.constructor!==Fe)return null;128&n.__u&&(c=32&n.__u,u=n.__c.__z)&&(t.__u|=c,d=a=[],u.nodeType==8?s=nt(u,a):a.push(u),s=a[0]||s),(u=W.__b)&&u(t);e:if(typeof O==`function`){f=o.length;try{if(_=t.props,v=(u=O.prototype)&&u.render,y=(u=O.contextType)&&r[u.__c],b=u?y?y.props.value:u.__:r,(p=n.__c)?(t.__c=p,2&p.__g&&(p.__g|=1)):(v?t.__c=p=new O(_,b):(t.__c=p=new q(_,b),p.constructor=O,p.render=ct),y&&y.sub(p),p.state||(p.state={}),p.__n=r,p.__g|=8,p.__h=[],p.__k=[]),v&&(p.__s||(p.__s=p.state),O.getDerivedStateFromProps&&(p.__s==p.state&&(p.__s=Ve({},p.__s)),Ve(p.__s,O.getDerivedStateFromProps(_,p.__s)))),m=p.props,h=p.state,p.__v=t,n.__c){if(_!==m&&v&&!O.getDerivedStateFromProps&&p.componentWillReceiveProps&&p.componentWillReceiveProps(_,b),t.__v==n.__v&&!(8&p.__g)||!(4&p.__g)&&p.shouldComponentUpdate&&!1===p.shouldComponentUpdate(_,p.__s,b)){t.__v!=n.__v&&(p.props=_,p.state=p.__s,p.__g&=-9),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(e){e&&(e.__=t)}),Le.push.apply(p.__h,p.__k),p.__k=[],p.__h.length&&o.push(p),s=J(n);break e}p.componentWillUpdate&&p.componentWillUpdate(_,p.__s,b),v&&p.componentDidUpdate&&p.__h.push(function(){p.componentDidUpdate(m,h,g)})}else v&&!O.getDerivedStateFromProps&&p.componentWillMount&&p.componentWillMount(),v&&p.componentDidMount&&p.__h.push(p.componentDidMount);p.context=b,p.props=_,p.__P=e,p.__g&=-5,x=W.__r,S=v?1:25;do p.__g&=-9,x&&x(t),u=p.render(p.props,p.state=p.__s,p.context);while(8&p.__g&&--S);v&&(Le.push.apply(p.__h,p.__k),p.__k=[]),p.state=p.__s,p.getChildContext&&(r=Ve({},r,p.getChildContext())),v&&n.__c&&p.getSnapshotBeforeUpdate&&(g=p.getSnapshotBeforeUpdate(m,h)),C=u&&u.type===Ge&&u.key==null?u.props.children:u,_.__P&&(u=s,i=(e=_.__P).namespaceURI,c=a=null,n.props&&n.props.__P!=e&&(n.__k.some(function(e){e&&st(e,e)}),n.__k=null),s=n.__k&&J(n,0)),s=Je(e,C,t,n,r,i,a,o,s,c,l),_.__P&&(t.__e=null,s=u),t.__u&=-161,d&&d.some(He),p.__h.length&&o.push(p),1&p.__g&&(p.__g&=-4)}catch(e){if(o.length=f,t.__v=null,c||a){if(e&&e.then){if(t.__u|=128|c,a){for(~(E=a.indexOf(s||void 0))||(E=a.length);(D=a[E-1])&&D.nodeType==8;)E--;for(;E<a.length;E++)if(D=a[E]){if(a[E]=null,w){if(D==T)break}else{if(D.nodeType!=8)break;D.data.startsWith(`$s`)&&(T=nt(w=D))}}}if(!w){for(;s&&s.nodeType==8&&s.nextSibling;)s=s.nextSibling;w=s}(u=nt(w=t.__c.__z||(t.__c.__z=w)))?(t.__e=w,s=u):t.__e=s,s&&=s.nextSibling}else a&&a.some(He)}else t.__e=n.__e;t.__k||=n.__k||[],t.__k.some(function(e){e&&(e.__=t)}),e&&e.then||rt(t),(u=n.__c)&&u.__v!=t&&((t.__c=u).__v=t),W.__e(e,t,n)}}else s=t.__e=at(n.__e,t,n,r,i,a,o,c,l,e);return(u=W.diffed)&&u(t),s}function nt(e,t){if(e&&e.nodeType==8&&e.data.startsWith(`$s`))for(var n=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith(`$s`))n++;else if(e.data.startsWith(`/$s`)&&!--n)return e}t&&t.push(e)}}function rt(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(rt))}function it(e,t,n){for(var r=0;r<n.length;)ot(n[r++],n[r++],n[r++]);W.__c&&W.__c(t,e),e.some(function(t){try{e=t.__h,t.__h=[],e.some(function(e){e.call(t)})}catch(e){W.__e(e,t.__v)}})}function at(e,t,n,r,i,a,o,s,c,l){var u,d,f,p,m,h,g,_,v=n.props||Ie,y=t.props,b=t.type;if(b==`svg`?i=`http://www.w3.org/2000/svg`:b==`math`?i=`http://www.w3.org/1998/Math/MathML`:i||=`http://www.w3.org/1999/xhtml`,a){for(u=0;u<a.length;u++)if((m=a[u])&&(b?m.localName==b:m.nodeType==3)){e=m,a[u]=null;break}}if(!e){if(_=l.ownerDocument||document,!b)return _.createTextNode(y);e=_.createElementNS(i,b,y.is?y:l),s&&=(W.__m&&W.__m(t,a),!1),a=null}if(b){if(l=b==`template`&&e.content||e,a=b==`textarea`&&y.defaultValue!=null?null:a&&Be.call(l.childNodes),!s&&a)for(v={},u=0;u<e.attributes.length;u++)v[(m=e.attributes[u]).name]=m.value;for(u in v)m=v[u],u==`dangerouslySetInnerHTML`?f=m:u==`children`||u in y||u==`value`&&`defaultValue`in y||u==`checked`&&`defaultChecked`in y||$e(e,u,null,m,i);for(u in y)m=y[u],u==`children`?p=m:u==`dangerouslySetInnerHTML`?d=m:u==`value`?h=m:u==`checked`?g=m:s&&typeof m!=`function`||v[u]===m||$e(e,u,m,v[u],i);d?(s||f&&(d.__html==f.__html||d.__html==e.innerHTML)||(e.innerHTML=d.__html),t.__k=[]):(f&&(e.textContent=``),(b==`foreignObject`||i==`http://www.w3.org/1998/Math/MathML`&&Re.test(b))&&(i=`http://www.w3.org/1999/xhtml`),Je(l,p,t,n,r,i,a,o,a?a[0]:n.__k&&J(n,0),s,c),a&&a.some(He)),s&&b!=`textarea`||(u=`value`,b==`progress`&&h==null?e.removeAttribute(u):h==null||h===e[u]&&(b!=`progress`||h)||$e(e,u,h,v[u],i),u=`checked`,g!=null&&g!=e[u]&&$e(e,u,g,v[u],i))}else v===y||s&&e.data==y||(e.data=y);return e}function ot(e,t,n,r){try{typeof e==`function`?t?t.__x=e(t)||1:(r&&=r.__c||r.__e)&&(t=r.__x)&&(r.__x=null,typeof t==`function`?t():e(null)):e.current=t}catch(e){W.__e(e,n)}}function st(e,t,n){var r,i,a,o;if(W.unmount&&W.unmount(e),!(r=e.ref)||r.current&&r.current!=e.__e||ot(r,null,t,e),r=e.__c){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(e){W.__e(e,t)}r.__P=r.__n=null}if(r=e.__k)for(o=0;o<r.length;o++)r[o]&&st(r[o],t,typeof e.type!=`function`||n&&!e.props.__P);n||((r=e.__c)&&(r=r.__z)&&(i=nt(r,a=[]))&&(r==e.__e&&a.some(He),He(i),He(r)),He(e.__e)),e.__e=e.__c=e.__=null}function ct(e,t,n){return this.constructor(e,n)}function lt(e,t){var n,r,i,a;W.__&&W.__(e,t),t.nodeType==9&&(t=t.documentElement),r=(n=e&&32&e.__u)?null:t.__k,t.__k=We(Ge,{children:[e]}),i=[],a=[],tt(t,t.__k,r||Ie,Ie,t.namespaceURI,r?null:t.firstChild?Be.call(t.childNodes):null,i,r?r.__e:t.firstChild,n,a),it(i,t.__k,a),t.__k.props.children=null}W={__e:function(e,t,n,r){for(var i,a,o;t=t.__;)if((i=t.__c)&&(t=i.__v)&&!(1&i.__g)){i.__g|=4;try{if((o=(a=i.constructor)&&a.getDerivedStateFromError)&&i.setState(a.getDerivedStateFromError(e)),i.componentDidCatch&&(i.componentDidCatch(e,r||{}),o=1),o&&8&i.__g)return void(i.__g|=2)}catch(t){e=t}}throw ke=0,e}},Oe=0,q.prototype.setState=function(e,t){var n=this.__s;n&&n!=this.state||(n=this.__s=Ve({},this.state)),typeof e==`function`&&(e=e(Ve({},n),this.props)),e&&(Ve(n,e),this.__v&&(t&&this.__k.push(t),Ke(this)))},q.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),Ke(this))},q.prototype.render=Ge,G=[],ke=0,Ae=function(e,t){return e.__v.__b-t.__v.__b},je=Symbol(),Me=/(PointerCapture)$|Capture$/i,Ne=0,Pe={};function ut(e){return`eng_calc_last_good:${e}`}function dt(e){let t=new Date(e);return Number.isNaN(t.getTime())?e:t.toLocaleDateString(`ru-RU`,{day:`2-digit`,month:`2-digit`,year:`numeric`})}function ft(e,t){try{window.localStorage.setItem(e,JSON.stringify(t))}catch{}}function pt(e){try{let t=window.localStorage.getItem(e);if(!t)return null;let n=JSON.parse(t),r=C(n.manifest),i=S(n.catalog);return!r.ok||!i.ok?null:{manifest:r.value,catalog:i.value,savedAt:n.savedAt}}catch{return null}}async function mt(e,t){let n=ut(t||e);try{let t=await fetch(e,{cache:`no-cache`});if(!t.ok)throw Error(`HTTP ${t.status} при загрузке manifest.json`);let r=C(await t.json());if(!r.ok)throw Error(`Некорректный manifest.json: ${r.errors[0]}`);let i=r.value,a=new URL(i.catalog_url,new URL(e,window.location.href)).toString(),o=await fetch(a);if(!o.ok)throw Error(`HTTP ${o.status} при загрузке ${i.catalog_url}`);let s=S(await o.json());if(!s.ok)throw Error(`Некорректный catalog_core.json: ${s.errors[0]}`);let c=s.value;return ft(n,{manifest:i,catalog:c,savedAt:new Date().toISOString()}),{catalog:c,manifest:i,isFallback:!1,fallbackReason:null,priceDateFormatted:dt(c.meta.updated_at)}}catch(e){let t=pt(n),r=e instanceof Error?e.message:String(e);if(t)return{catalog:t.catalog,manifest:t.manifest,isFallback:!0,fallbackReason:r,priceDateFormatted:dt(t.catalog.meta.updated_at)};throw e}}var ht,Y,gt,_t=Object.is,vt=0,yt=[],bt=[],X=W,xt=X.__r,St=X.diffed,Ct=X.__c,wt=X.unmount;function Tt(e){var t=ht++;X.__h&&X.__h(Y,t,vt||e),vt=0;var n=Y.__H||(Y.__H={__:[],__h:[]});return n.__[t]||(n.__[t]={})}function Z(e){return vt=1,Et(Lt,e)}function Et(e,t,n){var r,i=Tt(2);return i.t=e,i.__c||(i.__=[n?n(t):Lt(void 0,t),function(e){var t=(i.__N||i.__)[0],n=i.t(t,e);_t(t,n)||(i.__N=[n,i.__[1]],i.__c.setState({}))}],i.__c=Y,Y.__f||(Y.__f=!0,Y.shouldComponentUpdate=(r=Y.shouldComponentUpdate,function(e,t,n){var i=this.__H;if(!i)return!0;var a=!1,o=this.props!=e;if(i.__.some(function(e){e.__N&&(a=!0,_t(e.__[0],e.__N[0])||(o=!0))}),r){var s=r.call(this,e,t,n);return a?s||o:s}return!a||o}))),i.__}function Dt(e,t){var n=Tt(3);!X.__s&&It(n.__H,t)&&(n.__P=!0,n.__=e,n.u=t,Y.__H.__h.push(n))}function Ot(e){return vt=5,Q(function(){return{current:e}},[])}function Q(e,t){var n=Tt(7);return It(n.__H,t)&&(n.__=e(),n.__H=t),n.__}function kt(e){for(var t,n=[],r=function(){try{Pt(t)}catch(r){e?X.__e(r,{__:(t=t.__P)&&t.__v}):(t.__c=function(){throw r},n.push(t))}};t=bt.shift();)r();bt=n}function At(){var e;do for(kt(1);e=yt.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(Pt),t.__h.some(Ft),t.__h=[]}catch(n){t.__h=[],X.__e(n,e.__v)}}while(bt.length)}X.__k=kt,X.__r=function(e){xt&&xt(e);var t=e.__c,n=t.__H;n&&(Y==t?t.__h=[]:(n.__h.some(Pt),n.__h.some(Ft)),n.__h=[],n.__.some(function(e){e.__N&&(e.__=e.__N),e.u=e.__N=void 0})),Y=t,ht=0},X.diffed=function(e){St&&St(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&Nt(yt.push(t)),t.__H.__.some(function(e){e.u&&(e.__H=e.u)})),Y=null},X.__c=function(e,t){t.some(function(e){try{e.__h.some(Pt),e.__h=e.__h.filter(function(e){return!e.__||Ft(e)})}catch(t){e.__h=[function(){throw t}]}}),Ct&&Ct(e,t)},X.unmount=function(e){wt&&wt(e);var t,n,r=e.__c;r&&r.__H&&(r.__H.__.some(function(r){try{if(r.__P&&r.__c){if(n===void 0){for(n=e.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n&&=n.__c}r.__P=n,Nt(bt.push(r))}else Pt(r)}catch(e){t=e}}),r.__H=void 0,t&&X.__e(t,r.__v))};var jt=typeof requestAnimationFrame==`function`;function Mt(e){var t=function(){clearTimeout(n),jt&&cancelAnimationFrame(r),setTimeout(e)},n=setTimeout(t,35),r=jt&&requestAnimationFrame(t)}function Nt(e){e!=1&&gt==X.requestAnimationFrame||((gt=X.requestAnimationFrame)||Mt)(At)}function Pt(e){var t=e.__c;typeof t==`function`&&(e.__c=void 0,t())}function Ft(e){e.__c=e.__()}function It(e,t){return!e||e.length!=t.length||t.some(function(t,n){return!_t(t,e[n])})}function Lt(e,t){return typeof t==`function`?t(e):t}var Rt=Symbol.for(`pv`),zt=0;Array.isArray;function $(e,t,n,r,i,a){t||={};var o,s,c=t;if(`ref`in c&&typeof e!=`function`)for(s in c={},t)s==`ref`?o=t[s]:c[s]=t[s];var l={type:e,props:c,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Rt,__v:--zt,__i:-1,__u:0};return(i||a)&&(l.__source=i,l.__self=a),W.vnode&&W.vnode(l),l}function Bt(e){let{catalog:t,assetsBaseUrl:n}=e,r=Q(()=>e.dealerId?t.dealers.find(t=>t.id===e.dealerId)??null:null,[t,e.dealerId]),i=r?.id??null,a=Q(()=>Object.keys(t.meta.exchange_rates),[t]),o=Q(()=>Array.from(new Set(t.materials.map(e=>e.category))),[t]),s=Q(()=>{let e=new Set;return t.geometry.hinge_cups&&e.add(t.geometry.hinge_cups.option_id),t.geometry.facade_cutout&&e.add(t.geometry.facade_cutout.option_id),t.options.filter(t=>!e.has(t.id))},[t]),c=Q(()=>{if(e.initialSku){let n=e.initialSku.trim().toUpperCase(),r=t.materials.find(e=>e.sku.toUpperCase()===n);if(r)return r}return t.materials[0]??null},[t,e.initialSku]),[l,u]=Z(e.initialCurrency&&a.includes(e.initialCurrency)?e.initialCurrency:r&&a.includes(r.currency)?r.currency:t.meta.currency_base),[d,f]=Z(c?.category??o[0]??``),[p,m]=Z(c?.sku??``),[h,g]=Z(396),[_,v]=Z(`396`),[y,b]=Z(716),[x,S]=Z(`716`),[C,w]=Z(1),[T,E]=Z(`1`),[D,O]=Z(!1),[k,j]=Z(!0),[M,N]=Z([]),[P,ee]=Z([]),[te,ne]=Z(0),[re,ie]=Z({status:`idle`,loadTimeMs:null,errorMessage:null}),[ae,F]=Z(!1),[le,I]=Z(null),[ue,L]=Z(null),[R,de]=Z(null),[fe,z]=Z(null),[_e,ye]=Z(null),xe=Q(()=>ve(),[]),Se=Ot(null),B=Ot(null);Dt(()=>pe(ie),[]),Dt(()=>{e.initialCurrency&&a.includes(e.initialCurrency)?u(e.initialCurrency):r&&a.includes(r.currency)&&u(r.currency)},[e.initialCurrency,r,a]),Dt(()=>{if(e.initialSku){let n=e.initialSku.trim().toUpperCase(),r=t.materials.find(e=>e.sku.toUpperCase()===n);r&&(f(r.category),m(r.sku))}},[e.initialSku,t]);let V=Q(()=>t.materials.filter(e=>e.category===d),[t,d]),we=Q(()=>({sku:p,width_mm:h,height_mm:y,quantity:C,has_cutout:D,has_hinges:k,extra_option_ids:M,dealer_id:i,currency:l}),[p,h,y,C,D,k,M,i,l]),H=Q(()=>se(we,t),[we,t]),Ee=Q(()=>P.length>0?P.map(e=>e.input):[we],[P,we]),U=Q(()=>ce(Ee,t,{dealerId:i,currency:l}),[Ee,t,i,l]),W=Q(()=>Ce(we,t),[we,t]),Oe=Q(()=>Te(W),[W]),G=Q(()=>JSON.stringify({currency:l,dealerId:i,items:Ee}),[l,i,Ee]);Dt(()=>{B.current&&=(URL.revokeObjectURL(B.current),null),de(null)},[G]),Dt(()=>()=>{B.current&&=(URL.revokeObjectURL(B.current),null)},[]);let K=()=>{ne(e=>{let t=e+1;return t>=2&&he(n),t})};Dt(()=>{N(e=>{let n=e.filter(e=>{let n=t.options.find(t=>t.id===e);return!(n?.min_height_mm!=null&&y<n.min_height_mm)});return n.length===e.length?e:n})},[y,t.options]),Dt(()=>{let n=P.length>0?`cart`:`draft`,a=U.items.map((e,t)=>{let n=e.optionsBreakdown.length>0?` | Опции: ${e.optionsBreakdown.map(e=>e.unit===`pcs`?`${e.name} (${e.count})`:e.name).join(`, `)}`:``;return`${t+1}. ${e.materialName} (${e.sku}) ${e.width_mm}×${e.height_mm} мм × ${e.quantity} шт${n} = ${e.lineTotalFormatted}`}),o=r?`Дилер: ${r.name} (${r.id})\n`:``,s={source:`eng-calc-widget`,schema_version:`2.4`,company:t.meta.company,dealer_id:i,currency:l,updated_at:t.meta.updated_at,mode:n,items:U.items.map(e=>({sku:e.sku,name:e.materialName,width_mm:e.width_mm,height_mm:e.height_mm,quantity:e.quantity,has_cutout:e.hasCutout,hinges:e.hingeCount,options:e.optionsBreakdown.map(e=>({id:e.id,name:e.name,unit:e.unit,count:e.count,subtotal_minor:e.subtotalMinor})),area_m2:Number((e.chargeableAreaM2*e.quantity).toFixed(4)),unit_price_minor:e.unitPriceMinor,line_total_minor:e.lineTotalMinor})),total_minor:U.totalMinor,total_formatted:U.totalFormatted,total_area_m2:U.totalChargeableAreaM2,total_weight_kg:U.totalWeightKg,lead_time_days:U.maxLeadTimeDays,summary_text:`${o}${a.join(`
`)}\nИТОГО: ${U.totalFormatted} (${U.totalChargeableAreaM2.toFixed(2)} м², ~${U.totalWeightKg.toFixed(1)} кг)`};e.onSpecChange(s)},[U,P.length,t,l,i,r]),Dt(()=>{e.onDiagnosticsChange({pdfEngineStatus:re.status,pdfLoadTimeMs:re.loadTimeMs,lastPdfGenerateMs:fe,lastPdfSizeBytes:_e,deliveryMode:xe,interactionCount:te,isFallback:e.isFallback,priceDate:e.priceDateFormatted})},[re,fe,_e,xe,te,e.isFallback,e.priceDateFormatted]);let ke=async()=>{let e=typeof performance<`u`?performance.now():Date.now(),i=await me(n),a=await De(Ce(Ee[0]??we,t)),o=new Date().toISOString(),s=`KP-${o.slice(2,10).replace(/-/g,``)}-${String(U.items.length).padStart(2,`0`)}`,c=await i.generateQuotePdfBlob({company:t.meta.company,branding:t.meta.branding,currency:l,spec:U,drawingPngDataUrl:a,drawingCaption:U.items.length>1?`Эскиз позиции №1 из спецификации`:null,generatedAtIso:o,quoteNumber:s,catalogUpdatedAt:t.meta.updated_at,dealer:r?{id:r.id,name:r.name,price_mode:r.price_mode,contact:r.contact}:null}),u=Math.round((typeof performance<`u`?performance.now():Date.now())-e);return z(u),ye(c.size),c};Dt(()=>{e.registerPdfGenerator(ke)}),Dt(()=>{if(xe===`anchor-download`||re.status!==`ready`)return;let e=window.setTimeout(()=>{ke().then(e=>{Se.current={signature:G,blob:e,filename:`kp-fasad.pdf`}}).catch(()=>{Se.current=null})},600);return()=>window.clearTimeout(e)},[G,xe,re.status]);let Ae=e=>{f(e);let n=t.materials.find(t=>t.category===e);n&&m(n.sku),K()},je=()=>{H.hasBlockingError||(he(n),ee(e=>[...e,{id:`${Date.now()}-${Math.random().toString(36).slice(2,7)}`,input:{...we}}]))},Me=e=>{g(e),v(String(e))},Ne=e=>{b(e),S(String(e))},Pe=e=>{let t=Math.min(500,Math.max(1,Math.trunc(e)));w(t),E(String(t))},Fe=()=>{let e=Number.parseInt(_,10);!_||Number.isNaN(e)||e<=0?v(String(h)):(g(e),v(String(e)))},Ie=()=>{let e=Number.parseInt(x,10);!x||Number.isNaN(e)||e<=0?S(String(y)):(b(e),S(String(e)))},Le=()=>{let e=Number.parseInt(T,10),t=Math.min(500,Math.max(1,Number.isNaN(e)?1:e));w(t),E(String(t))},Re=e=>{e.width_mm!==void 0&&Me(e.width_mm),e.height_mm!==void 0&&Ne(e.height_mm),e.has_cutout!==void 0&&O(e.has_cutout),K()},ze=(e,t)=>{B.current&&URL.revokeObjectURL(B.current);let n=URL.createObjectURL(e);B.current=n,de({blob:e,url:n,filename:t})},Be=()=>{if(!R)return;let e=`КП — ${t.meta.company}`;if(typeof navigator<`u`&&typeof navigator.share==`function`&&typeof File<`u`){let t=new File([R.blob],R.filename,{type:`application/pdf`});navigator.share({files:[t],title:e}).catch(()=>{I(ge)});return}let n=document.createElement(`a`);n.href=R.url,n.download=R.filename,n.style.display=`none`,document.body.appendChild(n),n.click(),n.remove()},Ve=async()=>{L(null),I(null);let e=Se.current;if(xe!==`anchor-download`&&e&&e.signature===G){let n=await be({blob:e.blob,filename:e.filename,title:`КП — ${t.meta.company}`,mode:xe});n.needsManualAction&&ze(e.blob,e.filename),n.showSafariHint&&I(n.hintText)}else{F(!0);try{let e=await ke(),n=await be({blob:e,filename:`kp-fasad.pdf`,title:`КП — ${t.meta.company}`,mode:xe});n.needsManualAction&&ze(e,`kp-fasad.pdf`),n.showSafariHint&&I(n.hintText)}catch(e){L(e instanceof Error?e.message:`Ошибка генерации PDF`)}finally{F(!1)}}},He=e=>{if(e.unit===`pct_material`)return`+${e.price}%`;let n=oe(e.price,t,i,l),r=e.unit===`m2`?`/м²`:e.unit===`lm_perimeter`||e.unit===`lm_width`?`/пог.м`:e.unit===`item`?`/изд.`:`/шт`;return`${A(n,l)}${r}`},Ue=e=>{e.min_height_mm!=null&&y<e.min_height_mm||(N(n=>{if(n.includes(e.id))return n.filter(t=>t!==e.id);let r=e.exclusive_group?.trim()||null;return[...r?n.filter(e=>(t.options.find(t=>t.id===e)?.exclusive_group?.trim()||null)!==r):n,e.id]}),K())},We=t.geometry.hinge_cups?t.options.find(e=>e.id===t.geometry.hinge_cups.option_id):void 0,Ge=t.geometry.facade_cutout?t.options.find(e=>e.id===t.geometry.facade_cutout.option_id):void 0,q=t.rules.width_mm,J=t.rules.height_mm,Ke=(q.max-q.min)%5==0?5:1,qe=(J.max-J.min)%5==0?5:1,Je=Math.min(q.max,Math.max(q.min,h)),Ye=Math.min(J.max,Math.max(J.min,y)),Xe=q.max>q.min?`${((Je-q.min)/(q.max-q.min)*100).toFixed(2)}%`:`0%`,Ze=J.max>J.min?`${((Ye-J.min)/(J.max-J.min)*100).toFixed(2)}%`:`0%`,Qe=H.warnings.some(e=>e.code===`WIDTH_OUT_OF_RANGE`),$e=H.warnings.some(e=>e.code===`HEIGHT_OUT_OF_RANGE`);return $(`div`,{class:`ec-root`,style:{"--eng-calc-accent":t.meta.branding.accent_color,"--eng-calc-accent-text":t.meta.branding.accent_text_color,"--eng-calc-surface":t.meta.branding.surface_color},children:[$(`header`,{class:`ec-header`,children:[$(`div`,{class:`ec-title-wrap`,children:[$(`h2`,{class:`ec-company`,children:t.meta.company}),$(`p`,{class:`ec-subtitle`,children:[`Онлайн-калькулятор мебельных фасадов МДФ · Прайс от `,e.priceDateFormatted,r?` · Дилер: ${r.name}`:``]})]}),$(`div`,{class:`ec-header-controls`,children:[$(`label`,{class:`ec-label`,for:`ec-currency`,children:`Валюта:`}),$(`select`,{id:`ec-currency`,class:`ec-select-sm`,value:l,onChange:e=>{u(e.currentTarget.value),K()},children:a.map(e=>$(`option`,{value:e,children:e},e))})]})]}),e.isFallback&&$(`div`,{class:`ec-banner ec-banner-warn`,role:`status`,"data-fallback-banner":`true`,children:$(`span`,{children:[`Офлайн-режим: сервер прайса временно недоступен, загружена сохраненная копия прайса от`,` `,$(`strong`,{children:e.priceDateFormatted}),`.`]})}),$(`div`,{class:`ec-grid`,children:[$(`section`,{class:`ec-preview-col`,"aria-label":`2D-чертеж изделия`,children:[$(`div`,{class:`ec-svg-box`,dangerouslySetInnerHTML:{__html:Oe}}),$(`div`,{class:`ec-chips`,children:[$(`span`,{class:`ec-chip`,children:[$(`span`,{class:`ec-swatch`,style:{backgroundColor:H.hex}}),H.sku]}),$(`span`,{class:`ec-chip`,"data-chip":`area`,children:[`Площадь: `,H.chargeableAreaM2.toFixed(3),` м²`,H.quantity>1?` (×${H.quantity} = ${(H.chargeableAreaM2*H.quantity).toFixed(3)})`:``]}),$(`span`,{class:`ec-chip`,"data-chip":`weight`,children:[`Вес: ~`,H.unitWeightKg.toFixed(2),` кг`,H.quantity>1?` (×${H.quantity} = ${H.totalWeightKg.toFixed(2)})`:``]}),$(`span`,{class:`ec-chip`,children:[`Срок: `,H.leadTimeDays,` раб. дн.`]})]})]}),$(`section`,{class:`ec-controls-col`,"aria-label":`Параметры фасада`,children:[$(`div`,{class:`ec-control-group`,children:[$(`h3`,{class:`ec-group-title`,children:`Материал`}),$(`div`,{class:`ec-row-2 ec-row-selects`,children:[$(`div`,{class:`ec-field`,children:[$(`label`,{class:`ec-label`,for:`ec-category`,children:`Категория`}),$(`select`,{id:`ec-category`,class:`ec-select`,value:d,onChange:e=>Ae(e.currentTarget.value),children:o.map(e=>$(`option`,{value:e,children:e},e))})]}),$(`div`,{class:`ec-field`,children:[$(`label`,{class:`ec-label`,for:`ec-material`,children:`Модель / Декор`}),$(`select`,{id:`ec-material`,class:`ec-select`,value:p,onChange:e=>{m(e.currentTarget.value),K()},children:V.map(e=>{let n=oe(e.price_m2,t,i,l);return $(`option`,{value:e.sku,children:[e.name,` (`,A(n,l),`/м²)`]},e.sku)})})]})]})]}),$(`div`,{class:`ec-control-group`,children:[$(`h3`,{class:`ec-group-title`,children:`Размеры и тираж`}),$(`div`,{class:`ec-row-2 ec-row-dims`,children:[$(`div`,{class:`ec-field`,children:[$(`label`,{class:`ec-label`,for:`ec-width`,children:[`Ширина, мм (`,q.min,`–`,q.max,`)`]}),$(`input`,{id:`ec-width`,class:`ec-input ec-num-input`,type:`text`,inputMode:`numeric`,pattern:`[0-9]*`,autoComplete:`off`,"aria-invalid":Qe?`true`:void 0,value:_,onInput:e=>{let t=e.currentTarget,n=t.value,r=n.replace(/\D/g,``);if(n!==r&&(t.value=r),v(r),r!==``){let e=Number.parseInt(r,10);e>0&&(g(e),K())}},onBlur:Fe,onKeyDown:e=>{e.key===`Enter`&&!e.isComposing&&(Fe(),e.currentTarget.blur())}}),$(`input`,{"aria-label":`Ползунок ширины`,"aria-valuetext":`${Je} мм`,class:`ec-range`,type:`range`,min:q.min,max:q.max,step:Ke,value:Je,style:{"--ec-range-pct":Xe},onInput:e=>{Me(Number(e.currentTarget.value)),K()}})]}),$(`div`,{class:`ec-field`,children:[$(`label`,{class:`ec-label`,for:`ec-height`,children:[`Высота, мм (`,J.min,`–`,J.max,`)`]}),$(`input`,{id:`ec-height`,class:`ec-input ec-num-input`,type:`text`,inputMode:`numeric`,pattern:`[0-9]*`,autoComplete:`off`,"aria-invalid":$e?`true`:void 0,value:x,onInput:e=>{let t=e.currentTarget,n=t.value,r=n.replace(/\D/g,``);if(n!==r&&(t.value=r),S(r),r!==``){let e=Number.parseInt(r,10);e>0&&(b(e),K())}},onBlur:Ie,onKeyDown:e=>{e.key===`Enter`&&!e.isComposing&&(Ie(),e.currentTarget.blur())}}),$(`input`,{"aria-label":`Ползунок высоты`,"aria-valuetext":`${Ye} мм`,class:`ec-range`,type:`range`,min:J.min,max:J.max,step:qe,value:Ye,style:{"--ec-range-pct":Ze},onInput:e=>{Ne(Number(e.currentTarget.value)),K()}})]})]}),$(`div`,{class:`ec-field ec-qty-field`,children:[$(`label`,{class:`ec-label`,for:`ec-qty`,children:`Количество, шт.`}),$(`div`,{class:`ec-stepper`,children:[$(`button`,{type:`button`,class:`ec-stepper-btn ec-stepper-dec`,"aria-label":`Уменьшить количество`,disabled:C<=1,onClick:()=>{Pe(C-1),K()},children:`−`}),$(`input`,{id:`ec-qty`,class:`ec-input ec-stepper-input`,type:`text`,inputMode:`numeric`,pattern:`[0-9]*`,autoComplete:`off`,value:T,onInput:e=>{let t=e.currentTarget,n=t.value,r=n.replace(/\D/g,``);if(n!==r&&(t.value=r),E(r),r!==``){let e=Number.parseInt(r,10);e>=1&&(w(Math.min(500,e)),K())}},onBlur:Le,onKeyDown:e=>{e.key===`Enter`&&!e.isComposing&&(Le(),e.currentTarget.blur())}}),$(`button`,{type:`button`,class:`ec-stepper-btn ec-stepper-inc`,"aria-label":`Увеличить количество`,disabled:C>=500,onClick:()=>{Pe(C+1),K()},children:`+`})]})]})]}),$(`fieldset`,{class:`ec-options-group`,children:[$(`legend`,{class:`ec-group-title`,children:`Дополнительная обработка`}),$(`div`,{class:`ec-options-list`,children:[We&&$(`label`,{class:`ec-check-row`,for:`ec-opt-hinges`,children:[$(`span`,{class:`ec-check-left`,children:[$(`input`,{id:`ec-opt-hinges`,class:`ec-checkbox`,type:`checkbox`,checked:k,onChange:e=>{j(e.currentTarget.checked),K()}}),$(`span`,{children:[We.name,` (`,H.hingeCount||`авто`,` шт.)`]})]}),$(`span`,{class:`ec-opt-price`,children:He(We)})]}),Ge&&$(`label`,{class:`ec-check-row`,for:`ec-opt-cutout`,children:[$(`span`,{class:`ec-check-left`,children:[$(`input`,{id:`ec-opt-cutout`,class:`ec-checkbox`,type:`checkbox`,checked:D,onChange:e=>{O(e.currentTarget.checked),K()}}),$(`span`,{children:Ge.name})]}),$(`span`,{class:`ec-opt-price`,children:He(Ge)})]}),s.map(e=>{let t=e.min_height_mm??null,n=t!==null&&y<t,r=!n&&M.includes(e.id);return $(`label`,{class:`ec-check-row${n?` ec-check-row-disabled`:``}`,for:`ec-opt-${e.id}`,"data-option-disabled":n?`true`:void 0,title:n?`Доступно при высоте от ${t} мм`:void 0,children:[$(`span`,{class:`ec-check-left`,children:[$(`input`,{id:`ec-opt-${e.id}`,class:`ec-checkbox`,type:`checkbox`,checked:r,disabled:n,onChange:()=>Ue(e)}),$(`span`,{children:[e.name,t!==null&&!e.name.toLowerCase().includes(`от ${t}`)&&$(`span`,{class:`ec-opt-hint`,children:[` (от `,t,` мм)`]})]})]}),$(`span`,{class:`ec-opt-price`,children:He(e)})]},e.id)})]})]}),H.warnings.length>0&&$(`div`,{"aria-live":`polite`,"data-warnings-box":`true`,children:H.warnings.map(e=>$(`div`,{class:`ec-banner ${e.severity===`error`?`ec-banner-error`:`ec-banner-warn`}`,"data-warning-code":e.code,children:[$(`span`,{children:e.message}),e.autoFix&&$(`button`,{type:`button`,class:`ec-btn ec-btn-secondary ec-btn-sm`,"data-autofix-btn":e.code,onClick:()=>Re(e.autoFix),children:`Исправить`})]},e.code))}),$(`div`,{class:`ec-price-card`,"aria-live":`polite`,children:[$(`div`,{class:`ec-price-row`,children:[$(`span`,{class:`ec-price-sub`,children:[`За 1 шт.: `,H.unitPriceFormatted]}),$(`span`,{class:`ec-price-main`,"data-active-total":`true`,children:H.lineTotalFormatted})]}),$(`div`,{class:`ec-actions`,children:[$(`button`,{type:`button`,class:`ec-btn ec-btn-primary`,disabled:H.hasBlockingError,"data-add-cart-btn":`true`,onClick:je,children:`Добавить в спецификацию`}),$(`button`,{type:`button`,class:`ec-btn ec-btn-secondary`,disabled:ae||U.hasBlockingErrors,"data-download-pdf-btn":`true`,onClick:Ve,children:ae?`Генерация PDF…`:`Скачать PDF-КП`})]}),R&&$(`div`,{class:`ec-pdf-ready`,role:`region`,"aria-label":`PDF-КП готов`,"data-pdf-ready-panel":`true`,children:[$(`div`,{class:`ec-pdf-ready-title`,children:`PDF-КП готов`}),$(`div`,{class:`ec-pdf-ready-actions`,children:[$(`button`,{type:`button`,class:`ec-btn ec-btn-primary ec-btn-sm`,"data-pdf-share-btn":`true`,onClick:Be,children:`Поделиться / Сохранить PDF`}),$(`a`,{class:`ec-btn ec-btn-secondary ec-btn-sm ec-link-btn`,href:R.url,target:`_blank`,rel:`noopener`,"data-pdf-open-link":`true`,children:`Открыть PDF в новой вкладке`})]}),$(`p`,{class:`ec-pdf-ready-hint`,children:`Если файл открылся во встроенном браузере, нажмите ⋯ → «Открыть в Safari», чтобы сохранить PDF.`})]}),le&&!R&&$(`div`,{class:`ec-banner ec-banner-info`,role:`status`,"data-safari-hint":`true`,children:le}),ue&&$(`div`,{class:`ec-banner ec-banner-error`,role:`alert`,children:ue})]})]})]}),$(`section`,{class:`ec-cart-section`,"aria-label":`Спецификация заказа`,children:[$(`div`,{class:`ec-cart-head`,children:[$(`h3`,{class:`ec-cart-title`,children:[`Спецификация (`,P.length>0?`${P.length} поз.`:`текущий расчет`,`)`]}),P.length>0&&$(`button`,{type:`button`,class:`ec-btn ec-btn-danger ec-btn-sm`,onClick:()=>ee([]),children:`Очистить`})]}),$(`div`,{class:`ec-table-wrap`,tabIndex:0,role:`region`,"aria-label":`Таблица позиций спецификации`,children:$(`table`,{class:`ec-table`,children:[$(`thead`,{children:$(`tr`,{children:[$(`th`,{children:`Материал`}),$(`th`,{children:`Размер, мм`}),$(`th`,{children:`Опции`}),$(`th`,{children:`Кол-во`}),$(`th`,{children:`Сумма`}),P.length>0&&$(`th`,{children:`Действие`})]})}),$(`tbody`,{children:U.items.map((e,t)=>$(`tr`,{children:[$(`td`,{"data-label":`Материал`,children:$(`span`,{children:[$(`strong`,{children:e.materialName}),` (`,e.sku,`)`]})}),$(`td`,{"data-label":`Размер`,children:[e.width_mm,`×`,e.height_mm,` мм`]}),$(`td`,{"data-label":`Опции`,children:e.optionsBreakdown.length>0?e.optionsBreakdown.map(e=>e.unit===`pcs`?`${e.name} (${e.count})`:e.name).join(`, `):`—`}),$(`td`,{"data-label":`Кол-во`,children:[e.quantity,` шт.`]}),$(`td`,{"data-label":`Сумма`,children:$(`strong`,{children:e.lineTotalFormatted})}),P.length>0&&$(`td`,{"data-label":`Действие`,children:$(`button`,{type:`button`,class:`ec-btn ec-btn-danger ec-btn-sm`,onClick:()=>ee(e=>e.filter((e,n)=>n!==t)),children:`Удалить`})})]},P[t]?.id??`draft-${t}`))})]})}),U.orderWarnings.length>0&&$(`div`,{"aria-live":`polite`,"data-order-warnings-box":`true`,style:`margin-top:10px`,children:U.orderWarnings.map(e=>$(`div`,{class:`ec-banner ec-banner-warn`,style:`border-radius:10px;border:1px solid #fde68a;margin-bottom:6px`,"data-order-warning-code":e.code,children:$(`span`,{children:e.message})},e.code))}),$(`div`,{class:`ec-totals-bar`,children:[$(`div`,{children:[$(`span`,{children:[`Площадь: `,$(`strong`,{children:[U.totalChargeableAreaM2.toFixed(3),` м²`]})]}),` `,`·`,` `,$(`span`,{children:[`Вес: `,$(`strong`,{children:[`~`,U.totalWeightKg.toFixed(2),` кг`]})]}),` `,`·`,` `,$(`span`,{children:[`Срок: `,$(`strong`,{children:[`от `,U.maxLeadTimeDays,` раб. дн.`]})]}),U.volumeDiscountMinor>0&&$(`span`,{children:[` `,`· Скидка `,U.volumeDiscountPct,`%:`,` `,$(`strong`,{children:[`−`,A(U.volumeDiscountMinor,l)]})]}),U.smallOrderSurchargeMinor>0&&$(`span`,{children:[` `,`· Малый заказ:`,` `,$(`strong`,{children:[`+`,A(U.smallOrderSurchargeMinor,l)]})]}),U.minOrderApplied&&U.minOrderDeltaMinor>0&&$(`span`,{children:[` `,`· Доплата до мин. заказа:`,` `,$(`strong`,{children:[`+`,A(U.minOrderDeltaMinor,l)]})]})]}),$(`div`,{class:`ec-price-main`,"data-spec-total":`true`,children:U.totalFormatted})]}),$(`p`,{class:`ec-disclaimer`,children:t.meta.branding.disclaimer})]})]})}var Vt=`
:host {
  all: initial;
  display: block;
  container-type: inline-size;
  font-family: 'EngCalcInter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  font-size: 16px;
  font-size-adjust: from-font;
  line-height: 1.45;
  color: #171C1B;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
}

:host([hidden]) {
  display: none;
}

*, *::before, *::after {
  box-sizing: border-box;
}

button, input, select {
  font: inherit;
  font-size: max(1rem, 1em);
  color: inherit;
  margin: 0;
}

.ec-root {
  --_accent: var(--eng-calc-accent, #1E40AF);
  --_accent-text: var(--eng-calc-accent-text, #FFFFFF);
  --_surface: var(--eng-calc-surface, #F8F9F8);
  background: #FFFFFF;
  border: 1px solid #DDE2E1;
  border-radius: 8px;
  overflow: hidden;
  width: 100%;
  max-width: 100%;
}

.ec-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 14px;
  padding: 14px 18px;
  background: #FFFFFF;
  border-bottom: 1px solid #ECEFEF;
}

.ec-title-wrap {
  min-width: 0;
}

.ec-company {
  font-size: 1.05rem;
  font-weight: 700;
  color: #171C1B;
  margin: 0;
  letter-spacing: -0.01em;
}

.ec-subtitle {
  font-size: 0.82rem;
  color: #55605D;
  margin: 2px 0 0;
}

.ec-header-controls {
  display: flex;
  align-items: center;
  gap: 8px;
}

.ec-select-sm {
  min-height: 36px;
  padding: 5px 10px;
  border: 1px solid #8B9492;
  border-radius: 6px;
  background: #FFFFFF;
  color: #171C1B;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
}

.ec-banner {
  padding: 10px 14px;
  font-size: 0.85rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.ec-banner-warn {
  background: #FFFBEB;
  color: #92400E;
  border-bottom: 1px solid #FDE68A;
}

.ec-banner-error {
  background: #FEF2F2;
  color: #991B1B;
  border: 1px solid #FECACA;
  border-radius: 6px;
  margin-top: 8px;
}

.ec-banner-info {
  background: #F0F9FF;
  color: #1E3A8A;
  border: 1px solid #BAE6FD;
  border-radius: 6px;
  margin-top: 8px;
}

.ec-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 18px;
  padding: 16px 18px;
}

@container (min-width: 760px) {
  .ec-grid {
    grid-template-columns: minmax(0, 1.08fr) minmax(0, 1fr);
    align-items: start;
    gap: 22px;
  }
}

.ec-preview-col {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}

.ec-svg-box {
  width: 100%;
  aspect-ratio: 460 / 380;
  background: #FAFBFA;
  border-radius: 6px;
  overflow: hidden;
}

.ec-svg-box svg {
  display: block;
  width: 100%;
  height: 100%;
}

.ec-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.ec-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 9px;
  border-radius: 5px;
  background: #F8F9F8;
  border: 1px solid #E2E6E5;
  color: #27302E;
  font-size: 0.79rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.ec-swatch {
  display: inline-block;
  width: 12px;
  height: 12px;
  border-radius: 3px;
  border: 1px solid rgba(23, 28, 27, 0.25);
  flex-shrink: 0;
}

.ec-controls-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
}

.ec-control-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ec-group-title {
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: #55605D;
  margin: 0;
  padding: 0;
}

.ec-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.ec-label {
  font-size: 0.84rem;
  font-weight: 600;
  color: #27302E;
}

.ec-input, .ec-select {
  width: 100%;
  min-height: 44px;
  padding: 8px 11px;
  border: 1px solid #8B9492;
  border-radius: 6px;
  background: #FFFFFF;
  color: #171C1B;
}

.ec-num-input {
  font-variant-numeric: tabular-nums;
  font-weight: 600;
}

.ec-input[aria-invalid="true"] {
  border-color: #B91C1C;
  background: #FEF2F2;
}

.ec-input:focus-visible,
.ec-select:focus-visible,
.ec-select-sm:focus-visible,
.ec-btn:focus-visible,
.ec-stepper-btn:focus-visible,
.ec-checkbox:focus-visible {
  outline: 2.5px solid var(--_accent);
  outline-offset: 2px;
}

.ec-row-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

@container (max-width: 520px) {
  .ec-row-selects {
    grid-template-columns: 1fr;
  }
}

@container (max-width: 480px) {
  .ec-row-dims {
    grid-template-columns: 1fr;
    gap: 14px;
  }
}

@container (max-width: 440px) {
  .ec-header {
    padding: 12px 14px;
  }
  .ec-grid {
    padding: 14px;
    gap: 14px;
  }
  .ec-cart-section {
    padding: 14px;
  }
}

/* Custom touch-friendly range slider (WebKit & Firefox rules kept strictly separate) */
.ec-range {
  --ec-slider-track-h: 6px;
  --ec-slider-thumb-size: 22px;
  appearance: none;
  -webkit-appearance: none;
  width: 100%;
  height: 36px;
  margin: 2px 0 0;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
}

.ec-range::-webkit-slider-runnable-track {
  height: var(--ec-slider-track-h);
  border: 0;
  border-radius: 3px;
  background: linear-gradient(
    to right,
    var(--_accent) var(--ec-range-pct, 0%),
    #D8DCDF var(--ec-range-pct, 0%)
  );
}

.ec-range::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: var(--ec-slider-thumb-size);
  height: var(--ec-slider-thumb-size);
  border-radius: 50%;
  background: #FFFFFF;
  border: 2.5px solid var(--_accent);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.22);
  margin-top: calc((var(--ec-slider-track-h) - var(--ec-slider-thumb-size)) / 2);
}

.ec-range::-moz-range-track {
  height: var(--ec-slider-track-h);
  border: 0;
  border-radius: 3px;
  background: linear-gradient(
    to right,
    var(--_accent) var(--ec-range-pct, 0%),
    #D8DCDF var(--ec-range-pct, 0%)
  );
}

.ec-range::-moz-range-thumb {
  width: var(--ec-slider-thumb-size);
  height: var(--ec-slider-thumb-size);
  box-sizing: border-box;
  border-radius: 50%;
  background: #FFFFFF;
  border: 2.5px solid var(--_accent);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.22);
}

.ec-range:focus-visible {
  outline: 2px solid var(--_accent);
  outline-offset: 2px;
  border-radius: 6px;
}

/* Quantity stepper */
.ec-qty-field {
  margin-top: 2px;
}

.ec-stepper {
  display: grid;
  grid-template-columns: 44px minmax(68px, 1fr) 44px;
  max-width: 196px;
  width: 100%;
  align-items: stretch;
}

.ec-stepper-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  min-height: 44px;
  border: 1px solid #8B9492;
  background: #F5F6F5;
  color: #171C1B;
  font-size: 1.15rem;
  font-weight: 600;
  line-height: 1;
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
  transition: background-color 0.12s ease;
}

.ec-stepper-btn:hover:not(:disabled) {
  background: #E9ECEB;
}

.ec-stepper-btn:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}

.ec-stepper-dec {
  border-radius: 6px 0 0 6px;
  border-right: 0;
}

.ec-stepper-inc {
  border-radius: 0 6px 6px 0;
  border-left: 0;
}

.ec-stepper-input {
  border-radius: 0;
  text-align: center;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  padding: 8px 6px;
}

.ec-stepper-btn:focus-visible,
.ec-stepper-input:focus-visible {
  position: relative;
  z-index: 1;
}

/* Borderless semantic options group */
.ec-options-group {
  border: 0;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ec-options-list {
  display: flex;
  flex-direction: column;
  border-top: 1px solid #ECEFEF;
}

.ec-check-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 40px;
  padding: 7px 8px;
  border-bottom: 1px solid #ECEFEF;
  cursor: pointer;
  transition: background-color 0.12s ease;
}

.ec-check-row:hover {
  background: #F8F9F8;
}

.ec-check-row:has(input:checked) {
  background: #F3F7F6;
}

.ec-check-left {
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 0.88rem;
  color: #171C1B;
}

.ec-checkbox {
  width: 18px;
  height: 18px;
  accent-color: var(--_accent);
  cursor: pointer;
  flex-shrink: 0;
}

.ec-opt-price {
  font-size: 0.8125rem;
  font-weight: 600;
  color: #55605D;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.ec-check-row-disabled {
  opacity: 0.52;
  cursor: not-allowed;
}

.ec-check-row-disabled:hover {
  background: transparent;
}

.ec-check-row-disabled .ec-checkbox {
  cursor: not-allowed;
}

.ec-opt-hint {
  font-size: 0.82em;
  color: #6A7471;
  font-weight: 500;
}

.ec-price-card {
  background: #F8F9F8;
  border: 1px solid #DDE2E1;
  border-radius: 6px;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ec-price-row {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.ec-price-main {
  font-size: 1.55rem;
  font-weight: 700;
  color: var(--_accent);
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.01em;
}

.ec-price-sub {
  font-size: 0.84rem;
  color: #55605D;
  font-variant-numeric: tabular-nums;
}

.ec-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.ec-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 44px;
  padding: 10px 16px;
  border-radius: 6px;
  border: 1px solid transparent;
  font-weight: 700;
  font-size: 0.92rem;
  cursor: pointer;
  flex: 1 1 180px;
  transition: opacity 0.15s ease, background-color 0.15s ease;
}

.ec-btn:disabled {
  opacity: 0.52;
  cursor: not-allowed;
}

.ec-btn-primary {
  background: var(--_accent);
  color: var(--_accent-text);
}

.ec-btn-secondary {
  background: #FFFFFF;
  color: var(--_accent);
  border-color: var(--_accent);
}

.ec-btn-sm {
  min-height: 36px;
  padding: 6px 12px;
  font-size: 0.84rem;
  flex: 0 0 auto;
}

.ec-btn-danger {
  background: #FFF1F2;
  color: #BE123C;
  border-color: #FECDD3;
}

.ec-link-btn {
  text-decoration: none;
}

.ec-pdf-ready {
  background: #F0FDF4;
  border: 1px solid #86EFAC;
  border-radius: 6px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ec-pdf-ready-title {
  font-size: 0.9rem;
  font-weight: 700;
  color: #166534;
}

.ec-pdf-ready-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.ec-pdf-ready-hint {
  margin: 0;
  font-size: 0.8rem;
  color: #1E3A8A;
}

.ec-cart-section {
  border-top: 1px solid #DDE2E1;
  padding: 16px 18px 18px;
}

.ec-cart-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 12px;
}

.ec-cart-title {
  font-size: 0.98rem;
  font-weight: 700;
  color: #171C1B;
  margin: 0;
}

.ec-table-wrap {
  width: 100%;
  max-width: 100%;
  overflow-x: auto;
  container-type: inline-size;
}

.ec-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.86rem;
  font-variant-numeric: tabular-nums;
}

.ec-table th {
  text-align: left;
  padding: 8px 10px;
  background: #F8F9F8;
  color: #55605D;
  font-weight: 700;
  font-size: 0.78rem;
  white-space: nowrap;
  border-bottom: 1px solid #DDE2E1;
}

.ec-table td {
  padding: 8px 10px;
  border-bottom: 1px solid #ECEFEF;
  vertical-align: middle;
}

@container (max-width: 540px) {
  .ec-table, .ec-table thead, .ec-table tbody, .ec-table tr, .ec-table th, .ec-table td {
    display: block;
    width: 100%;
  }
  .ec-table thead {
    display: none;
  }
  .ec-table tr {
    border: 1px solid #DDE2E1;
    border-radius: 6px;
    padding: 8px 10px;
    margin-bottom: 10px;
    background: #FFFFFF;
  }
  .ec-table td {
    border: 0;
    padding: 4px 0;
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    text-align: right;
    gap: 8px;
  }
  .ec-table td::before {
    content: attr(data-label);
    font-weight: 600;
    color: #55605D;
    text-align: left;
    flex-shrink: 0;
  }
}

.ec-totals-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 14px;
  margin-top: 12px;
  padding: 12px 14px;
  background: #F8F9F8;
  border-radius: 6px;
  border: 1px solid #DDE2E1;
  font-size: 0.88rem;
  font-variant-numeric: tabular-nums;
}

.ec-disclaimer {
  margin: 12px 0 0;
  font-size: 0.78rem;
  color: #6A7471;
}

@media (pointer: coarse) {
  .ec-input, .ec-select, .ec-btn, .ec-stepper-btn {
    min-height: 48px;
  }
  .ec-check-row {
    min-height: 44px;
  }
}
`,Ht=`eng-calc-inter-font-face`,Ut=null;function Wt(){if(typeof CSSStyleSheet>`u`)return null;if(!Ut)try{let e=new CSSStyleSheet;e.replaceSync(Vt),Ut=e}catch{return null}return Ut}function Gt(e){if(typeof document>`u`||!document.head||document.getElementById(Ht))return;let t=I(e),n=document.createElement(`style`);n.id=Ht,n.textContent=`
@font-face {
  font-family: 'EngCalcInter';
  src: url('${t}EngCalcInter-Regular.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'EngCalcInter';
  src: url('${t}EngCalcInter-Bold.woff2') format('woff2');
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}
`.trim(),document.head.appendChild(n)}function Kt(e,t){if(typeof document>`u`||!e.trim())return;let n=JSON.stringify(t),r=e.replace(/"/g,`\\"`);document.querySelectorAll(`input[name="${r}"], textarea[name="${r}"]`).forEach(e=>{e.value!==n&&(e.value=n,e.dispatchEvent(new Event(`input`,{bubbles:!0})),e.dispatchEvent(new Event(`change`,{bubbles:!0})))})}var qt=typeof HTMLElement<`u`?HTMLElement:class{},Jt=class extends qt{static observedAttributes=[`manifest-url`,`assets-base-url`,`target-form-field`,`dealer-id`,`currency`,`initial-sku`];#e;#t=null;#n=null;#r=null;#i=null;#a=!1;constructor(){super();let e=this.attachShadow({mode:`open`}),t=Wt();if(t&&`adoptedStyleSheets`in e)e.adoptedStyleSheets=[t];else{let t=document.createElement(`style`);t.textContent=Vt,e.appendChild(t)}this.#e=document.createElement(`div`),e.appendChild(this.#e)}get manifestUrl(){return this.getAttribute(`manifest-url`)||`./manifest.json`}get assetsBaseUrl(){return I(this.getAttribute(`assets-base-url`))}get targetFormField(){return this.getAttribute(`target-form-field`)||`calc_spec`}get dealerId(){return this.getAttribute(`dealer-id`)||null}get currency(){return this.getAttribute(`currency`)||null}get initialSku(){return this.getAttribute(`initial-sku`)||null}connectedCallback(){Gt(this.assetsBaseUrl),this.#a||(this.#a=!0,this.reloadCatalog())}disconnectedCallback(){lt(null,this.#e)}attributeChangedCallback(e,t,n){t!==n&&this.#a&&(e===`assets-base-url`&&Gt(this.assetsBaseUrl),e===`manifest-url`?this.reloadCatalog():this.#t&&this.#s())}async reloadCatalog(e,t){let n=e||this.manifestUrl;this.#o(`Загрузка прайс-листа и инженерных правил…`);try{this.#t=await mt(n,t||this.manifestUrl),this.#s()}catch(e){let t=e instanceof Error?e.message:String(e);this.#o(`Не удалось загрузить каталог: ${t}`,!0)}}async generateQuotePdfBlob(){if(!this.#i)throw Error(`Калькулятор еще не инициализирован`);return this.#i()}getLastSpec(){return this.#n}getDiagnostics(){return this.#r}#o(e,t=!1){lt(Ue(`div`,{class:`ec-root`,style:`padding:20px`},Ue(`div`,{class:t?`ec-banner ec-banner-error`:`ec-banner ec-banner-info`,role:t?`alert`:`status`},e)),this.#e)}#s(){if(!this.#t)return;let e=this.#t;lt(Ue(Bt,{catalog:e.catalog,isFallback:e.isFallback,fallbackReason:e.fallbackReason,priceDateFormatted:e.priceDateFormatted,assetsBaseUrl:this.assetsBaseUrl,dealerId:this.dealerId,initialCurrency:this.currency,initialSku:this.initialSku,onSpecChange:e=>{this.#n=e,Kt(this.targetFormField,e),this.dispatchEvent(new CustomEvent(`eng-calc:spec-change`,{bubbles:!0,composed:!0,detail:e}))},onDiagnosticsChange:e=>{this.#r=e,this.dispatchEvent(new CustomEvent(`eng-calc:diagnostics`,{bubbles:!0,composed:!0,detail:e}))},registerPdfGenerator:e=>{this.#i=e}}),this.#e)}};function Yt(e=`eng-calc-widget`){typeof customElements<`u`&&!customElements.get(e)&&customElements.define(e,Jt)}Yt();var Xt={packageName:`@eng-pipeline/calc-widget`,schemaVersion:`2.4`,engineStage:F,svgStage:U,pdfStage:xe};return e.ENGINE_STAGE=F,e.EngCalcWidgetElement=Jt,e.IOS_SAFARI_HINT_TEXT=ge,e.PDF_STAGE=xe,e.SCHEMA_VERSION=t,e.SVG_STAGE=U,e.WIDGET_BOOTSTRAP_INFO=Xt,e.addRationals=D,e.arrowTrianglePoints=B,e.buildFacadeDrawingModel=Ce,e.calculateDisplayUnitPriceMinor=oe,e.calculateItem=se,e.calculateSpecification=ce,e.decimalToRational=T,e.decimalToScaledBigInt=E,e.deliverPdfBlob=be,e.detectPdfDeliveryMode=ve,e.formatMinorCurrency=A,e.getDefaultAssetsBaseUrl=function(){return le},e.getPdfLoaderTelemetry=function(){return de},e.isIosDevice=_e,e.loadPdfEngine=me,e.mulRationals=O,e.normalizeBaseUrl=I,e.parseReferenceCsv=function(e){let t=e.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`));if(t.length<2)return[];let n=t[0].includes(`;`)?`;`:`,`,r=t[0].split(n).map(e=>e.trim().toLowerCase()),i=e=>r.indexOf(e),a=[];for(let e=1;e<t.length;e++){let r=t[e].split(n).map(e=>e.trim()),o=e=>{let t=i(e);return t>=0&&t<r.length?r[t]:``},s=o(`extra_option_ids`),c=s?s.split(`|`).map(e=>e.trim()).filter(Boolean):[],l=o(`dealer_id`)||null,u=o(`currency`)||null,d=o(`expected_hinges`);a.push({id:o(`id`)||`ROW-${e}`,description:o(`description`)||`Case ${e}`,input:{sku:o(`sku`),width_mm:Number.parseInt(o(`width_mm`),10),height_mm:Number.parseInt(o(`height_mm`),10),quantity:Number.parseInt(o(`quantity`)||`1`,10),has_cutout:o(`has_cutout`).toLowerCase()===`true`||o(`has_cutout`)===`1`,has_hinges:o(`has_hinges`).toLowerCase()===`true`||o(`has_hinges`)===`1`,extra_option_ids:c,dealer_id:l,currency:u},expected_unit_minor:Number.parseInt(o(`expected_unit_minor`),10),expected_line_total_minor:Number.parseInt(o(`expected_line_total_minor`),10),expected_hinges:d?Number.parseInt(d,10):void 0})}return a},e.prefetchPdfEngine=he,e.registerEngCalcWidget=Yt,e.renderFacadeDrawingToPngDataUrl=De,e.renderFacadeSvgMarkup=Te,e.resolveHingeCount=P,e.roundRationalToMinor=k,e.runReferenceCases=function(e,t){let n=[];for(let r of t){let t=se(r.input,e),i=t.unitPriceMinor!==r.expected_unit_minor,a=t.lineTotalMinor!==r.expected_line_total_minor,o=r.expected_hinges!==void 0&&t.hingeCount!==r.expected_hinges;(i||a||o)&&n.push({id:r.id,description:r.description,expectedUnitMinor:r.expected_unit_minor,actualUnitMinor:t.unitPriceMinor,expectedLineTotalMinor:r.expected_line_total_minor,actualLineTotalMinor:t.lineTotalMinor})}return n},e.scheduleIdle=ue,e.subscribePdfLoaderTelemetry=pe,e.validateItemConstraints=ee,e})({});
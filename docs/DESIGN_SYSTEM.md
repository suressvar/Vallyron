# Visual integration

Edit src/styles/global.css for shared tokens. Keep component-specific layout in adjacent CSS Modules.

1. Set paper, ink, rule and control variables in :root. For seasonal variants override them under a data-theme attribute on the layout. Verify contrast and focus in each variant.
2. After approval, register licensed Lora and Poppins files with next/font/local in src/app/layout.tsx. Attach their variable classes to the body, map --font to Poppins and set headings to Lora. Recheck line breaks and weights.
3. Keep the text home link until a monochrome wordmark is approved. Use an optimized copy with explicit dimensions and an accessible company name. Put approved image derivatives under public and use next/image with responsive sizes. Give decorative images empty alt text.
4. Adjust --s1 through --s6, --pad, --block, --measure and --container for rhythm. CSS media queries use literal rem values. Keep the 48rem column and 64rem navigation tokens, module queries and Header matchMedia condition synchronized.
5. Use --duration for transitions. Respect reduced motion and retain keyboard focus and immediate access to content. Preserve skip and navigation stacking order. Rerun the six-width tests after styling changes.

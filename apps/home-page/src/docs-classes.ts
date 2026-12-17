export const docsArticle = [
  "text-base leading-[1.75] break-anywhere",
  "[&_[id]]:scroll-mt-[5.5rem]",
  "[&_:where(h1,h2,h3,h4,h5,h6)]:text-foreground [&_:where(h1,h2,h3,h4,h5,h6)]:font-medium [&_:where(h1,h2,h3,h4,h5,h6)]:tracking-[-0.03em] [&_:where(h1,h2,h3,h4,h5,h6)]:leading-[1.35] [&_:where(h1,h2,h3,h4,h5,h6)]:text-balance",
  "[&>h1]:mb-7 [&>h1]:text-[clamp(2rem,4vw,2.5rem)] [&>h1]:leading-[1.2] [&>h1]:tracking-[-0.045em]",
  "[&>section]:mt-11 [&>h2]:mt-11 [&_h2:not([data-slot])]:text-2xl [&_h3:not([data-slot])]:text-[1.2rem]",
  "[&>:is(p,ul,ol,table,blockquote,.docs-figure,.docs-demo)]:mt-5 [&>section>p]:mt-5",
  "[&_:is(p,li,td)>a:not([class])]:text-foreground [&_:is(p,li,td)>a:not([class])]:underline [&_:is(p,li,td)>a:not([class])]:decoration-foreground/70 [&_:is(p,li,td)>a:not([class])]:underline-offset-[0.22em] [&_:is(p,li,td)>a:not([class]):hover]:decoration-current",
  "[&>:is(ol,ul)]:list-[revert] [&>:is(ol,ul)]:pl-6 [&>:is(ol,ul)_li+li]:mt-2.5 [&>:is(ol,ul)_li>*+*]:mt-2.5",
  "[&_strong]:font-semibold [&_strong]:text-foreground [&_blockquote]:border-l-[3px] [&_blockquote]:border-card-sage [&_blockquote]:pl-5 [&>blockquote]:border-card-lemon [&>blockquote]:bg-card-lemon/60",
  "[&_cite]:mt-2 [&_cite]:block [&_cite]:text-sm [&_cite]:text-foreground/70 [&_cite]:not-italic",
  "[&_:is(p,a,li,td)>code]:rounded-[0.3rem] [&_:is(p,a,li,td)>code]:border [&_:is(p,a,li,td)>code]:border-foreground/10 [&_:is(p,a,li,td)>code]:bg-background [&_:is(p,a,li,td)>code]:px-[0.3em] [&_:is(p,a,li,td)>code]:py-[0.1em] [&_:is(p,a,li,td)>code]:text-[0.875em]",
  "[&_pre]:mt-4 [&_pre]:rounded-xl [&_pre]:border [&_pre]:border-foreground/10 [&_pre]:bg-background [&_pre]:p-5 [&_pre]:font-mono [&_pre]:text-sm [&_pre]:leading-[1.7] [&_pre]:whitespace-pre-wrap",
  "[&_table]:w-full [&_table]:text-sm [&_table]:leading-[1.55] [&_:is(th,td)]:border-b [&_:is(th,td)]:border-foreground/10 [&_:is(th,td)]:px-2 [&_:is(th,td)]:py-2.5 [&_:is(th,td)]:text-left [&_:is(th,td)]:align-top [&_thead]:bg-background",
  "[&_.docs-demo_:is(h2,h3,strong)]:text-inherit [&_.docs-demo_code]:border-0 [&_.docs-demo_code]:bg-transparent [&_.docs-demo_code]:p-0 [&_.docs-demo_code]:text-inherit",
].join(" ");

export const docsDemo =
  "docs-demo rounded-[0.875rem] bg-background p-[clamp(0.5rem,2vw,1.25rem)] leading-normal text-foreground";
export const docsButton =
  "inline-flex min-h-[2.125rem] items-center justify-center gap-2 rounded-md border border-foreground bg-foreground px-3 py-1 text-sm font-medium text-background hover:border-foreground/70 hover:bg-foreground/85";

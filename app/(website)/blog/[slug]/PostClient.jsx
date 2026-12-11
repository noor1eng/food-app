"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock } from "lucide-react";
import { useI18n } from "@/app/il8n";
import { BODY, DISPLAY, body, display } from "../fonts";
import {
  POSTS,
  categoryLabelKey,
  formatDate,
  getPost,
  initials,
  unsplash,
} from "../data";

function AuthorCard({ post, language }) {
  const { t } = useI18n();
  return (
    <div className="rounded-[26px] border border-stone-200/80 bg-white p-5">
      <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-stone-400">
        {t("blog.aboutAuthor")}
      </p>
      <div className="mt-4 flex items-center gap-3">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[13px] font-bold text-[#a95f00]">
          {initials(post.author)}
        </span>
        <div className="min-w-0">
          <p className="truncate text-[14px] font-semibold text-stone-900">
            {post.author}
          </p>
          <p className="truncate text-[11.5px] text-stone-400">{post.role}</p>
        </div>
      </div>
      <p className="mt-4 text-[12.5px] leading-[1.65] text-stone-500">
        {language === "ar"
          ? "بيكتب عن الطبخ اليومي، المكوّنات المحلية، والناس اللي ورا كل وصفة."
          : "Writes about everyday cooking, local ingredients, and the people behind every recipe."}
      </p>
    </div>
  );
}

export default function BlogPostPage({ slug }) {
  const { t, language } = useI18n();

  const post = getPost(String(slug || ""));

  const BackArrow = language === "ar" ? ArrowRight : ArrowLeft;

  if (!post) {
    return (
      <div
        dir={language === "ar" ? "rtl" : "ltr"}
        className={`${display.variable} ${body.variable} min-h-[70vh] bg-white text-stone-900`}
        style={{ fontFamily: BODY }}
      >
        <div className="mx-auto flex max-w-3xl flex-col items-start px-5 py-24 sm:px-8">
          <p
            className="text-[32px] text-stone-800"
            style={{ fontFamily: DISPLAY }}
          >
            {language === "ar"
              ? "ما لقينا هالحكاية."
              : "We couldn't find that story."}
          </p>
          <Link
            href="/blog"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-stone-900 py-2 ps-4 pe-4 text-[12.5px] font-semibold text-white transition-colors hover:bg-black"
          >
            <BackArrow size={14} className="text-[#ffa71c]" />
            {t("blog.back")}
          </Link>
        </div>
      </div>
    );
  }

  const related = POSTS.filter((item) => item.slug !== post.slug).slice(0, 3);

  return (
    <div
      dir={language === "ar" ? "rtl" : "ltr"}
      className={`${display.variable} ${body.variable} min-h-screen bg-white text-stone-900`}
      style={{ fontFamily: BODY }}
    >
      {/* شريط علوي */}
      <div className="border-b border-stone-300/70">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.22em] text-stone-500 transition-colors hover:text-stone-900"
          >
            <BackArrow size={13} className="text-[#ffa71c]" />
            {t("blog.back")}
          </Link>
          <span className="hidden text-[10.5px] font-medium uppercase tracking-[0.22em] text-stone-400 sm:inline">
            {t("blog.kicker")}
          </span>
        </div>
      </div>

      {/* العنوان */}
      <header className="mx-auto max-w-5xl px-5 pt-10 sm:px-8 sm:pt-14">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[10.5px] font-bold uppercase tracking-[0.18em]">
          <span className="rounded-full bg-stone-900 px-3 py-1 text-white">
            {t(categoryLabelKey(post.category))}
          </span>
          <span className="text-stone-400">
            {formatDate(post.date, language)}
          </span>
          <span className="h-1 w-1 rounded-full bg-stone-300" />
          <span className="inline-flex items-center gap-1.5 text-stone-400">
            <Clock size={11} />
            {t("blog.minRead", { count: post.readTime })}
          </span>
        </div>

        <h1
          className="mt-5 text-[36px] leading-[1.03] tracking-[-0.03em] text-stone-900 sm:text-[54px] lg:text-[62px]"
          style={{ fontFamily: DISPLAY, fontWeight: 500 }}
        >
          {post.title}
        </h1>

        <p className="mt-5 max-w-2xl text-[15px] leading-[1.75] text-stone-600 sm:text-[16.5px]">
          {post.excerpt}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-stone-300/70 pt-5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#ffa71c]/15 text-[12px] font-bold text-[#a95f00]">
            {initials(post.author)}
          </span>
          <div>
            <p className="text-[13px] font-semibold text-stone-800">
              {post.author}
            </p>
            <p className="text-[11px] text-stone-400">{post.role}</p>
          </div>
        </div>
      </header>

      {/* صورة ثابتة */}
      <div className="mx-auto max-w-6xl px-5 pt-8 sm:px-8">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[30px] bg-stone-200 sm:aspect-[16/8]">
          <Image
            src={unsplash(post.image, 1600)}
            alt={post.title}
            fill
            priority
            unoptimized
            sizes="(max-width: 1152px) 100vw, 1152px"
            className="object-cover"
          />
        </div>
      </div>

      {/* المتن + العمود الجانبي */}
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-12 sm:px-8 sm:pt-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <article className="lg:col-span-8">
            {post.content.map((block, index) => {
              if (block.type === "h") {
                return (
                  <h2
                    key={index}
                    className="mt-10 text-[26px] leading-[1.2] tracking-[-0.01em] text-stone-900 sm:text-[30px]"
                    style={{ fontFamily: DISPLAY, fontWeight: 500 }}
                  >
                    {block.text}
                  </h2>
                );
              }

              if (block.type === "quote") {
                return (
                  <blockquote
                    key={index}
                    className="my-9 border-s-2 border-[#ffa71c] ps-5 text-[21px] leading-[1.45] text-stone-800 sm:text-[24px]"
                    style={{
                      fontFamily: DISPLAY,
                      fontStyle: "italic",
                      fontWeight: 400,
                    }}
                  >
                    “{block.text}”
                  </blockquote>
                );
              }

              const isLead = index === 0;
              return (
                <p
                  key={index}
                  className={`mt-5 text-[15px] leading-[1.9] text-stone-600 sm:text-[15.5px] ${
                    isLead
                      ? "first-letter:float-start first-letter:me-3 first-letter:text-[54px] first-letter:leading-[0.85] first-letter:text-[#a95f00]"
                      : ""
                  }`}
                >
                  {block.text}
                </p>
              );
            })}

            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-stone-300/70 pt-6">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-[12px] font-semibold text-stone-600 transition-colors hover:text-stone-900"
              >
                <BackArrow size={14} className="text-[#ffa71c]" />
                {t("blog.back")}
              </Link>
              <span className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-stone-400">
                {t("blog.kicker")}
              </span>
            </div>
          </article>

          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <AuthorCard post={post} language={language} />

              <div className="mt-8">
                <h2 className="border-b border-stone-300/70 pb-3 text-[11px] font-bold uppercase tracking-[0.22em] text-stone-400">
                  {t("blog.moreStories")}
                </h2>
                <div className="mt-5 flex flex-col gap-4">
                  {related.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/blog/${item.slug}`}
                      className="group flex items-center gap-3"
                    >
                      <div className="relative h-[68px] w-[88px] shrink-0 overflow-hidden rounded-[14px] bg-stone-200">
                        <Image
                          src={unsplash(item.image, 300)}
                          alt={item.title}
                          fill
                          unoptimized
                          sizes="88px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#a95f00]">
                          {t(categoryLabelKey(item.category))}
                        </p>
                        <p
                          className="mt-1 line-clamp-2 text-[13.5px] leading-[1.3] text-stone-800 transition-colors group-hover:text-[#a95f00]"
                          style={{ fontFamily: DISPLAY, fontWeight: 500 }}
                        >
                          {item.title}
                        </p>
                      </div>
                      <ArrowUpRight
                        size={14}
                        className="ms-auto shrink-0 text-stone-300 transition-colors group-hover:text-[#a95f00]"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

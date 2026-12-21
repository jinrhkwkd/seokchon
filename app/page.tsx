import Image from "next/image";
import Link from "next/link";
import { GateScroll } from "@/components/GateScroll";
import { business, menus, faqs, trustSignals } from "@/lib/content";
import { getAllPosts, formatPostDate } from "@/lib/posts";
import { PhoneCTA } from "@/components/PhoneCTA";
import { MapEmbed } from "@/components/MapEmbed";
import { BlogCard, type BlogCardData } from "@/components/BlogCard";
import {
  JsonLd,
  buildRestaurantSchema,
  buildFaqPageSchema,
} from "@/lib/schema";

const won = (value: number) => `${value.toLocaleString("ko-KR")}원`;

export default function Home() {
  const homeFaqs = faqs.filter((faq) => faq.onHomepage);
  const latestCards: BlogCardData[] = getAllPosts()
    .slice(0, 3)
    .map((post) => ({
      slug: post.slug,
      title: post.title,
      description: post.description,
      dateLabel: formatPostDate(post.publishedAt),
      publishedAt: post.publishedAt,
      readingMinutes: post.readingMinutes,
      targetQuery: post.targetQuery,
      thumbnail: post.thumbnail,
      aiImage: post.aiImage,
    }));

  return (
    <>
      <JsonLd data={buildRestaurantSchema()} />
      <JsonLd data={buildFaqPageSchema(homeFaqs)} />

      {/* 1. 입구 → 실내 */}
      <GateScroll>
        <div className="gate-stage">
          <Image src="/images/home/indoor.webp" alt="석촌 실내 좌석" fill priority sizes="100vw" className="gate-inside object-cover" />
          <Image src="/images/home/exterior.webp" alt="석촌 매장 입구" fill priority sizes="100vw" className="gate-outside object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/25" />

          <div className="gate-first absolute inset-x-0 bottom-0 px-5 pb-44 text-center md:pb-24">
            <p className="text-xs tracking-[0.3em] text-white/70 uppercase">
              Since {business.foundedYearApprox}
            </p>
            <h1 className="hero-title mt-4 font-serif-kr text-4xl leading-[1.3] font-bold text-balance md:text-6xl">
              남한산성 {business.yearsInOperation}년 전통<br />
              백숙 전문점 {business.name}
            </h1>
            <p className="mt-5 text-base text-white/85 md:text-lg">
              안심식당 인증 · KBS 방송 2회 · 실내·야외 각 100석
            </p>
            <p className="mt-8 text-sm text-white/60">아래로 내리시면 안으로 들어갑니다 ↓</p>
          </div>

          <div className="gate-second absolute inset-x-0 bottom-0 mx-auto max-w-5xl px-5 pb-44 md:pb-28">
            <p className="font-serif-kr text-3xl leading-snug font-bold md:text-5xl">
              어서 오세요,<br />자리는 넉넉합니다
            </p>
            <p className="mt-4 text-white/85">매일 {business.openingTime} ~ {business.closingTime} · 최대 {business.capacity.maxGroupAtOnce}명</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <PhoneCTA />
              <GhostLink href="/menu">메뉴·가격 보기</GhostLink>
            </div>
          </div>
        </div>
      </GateScroll>

      {/* 2. 끓는 백숙 (실제 촬영 영상) */}
      <Scene
        media={<LoopVideo src="/videos/baeksuk-hero.mp4" label="석촌의 백숙이 끓고 있는 영상" />}
        title={<>주문하시면<br />그때부터 끓입니다</>}
      >
        <p>백숙은 {business.avgCookingTimeMinutes} 걸립니다. 출발하실 때 전화 주시면 도착 시간에 맞춰 준비합니다.</p>
        <PhoneCTA label="도착 시간 알려 주기" />
      </Scene>

      {/* 3. 들어 올리기 */}
      <Scene
        ai
        media={<LoopVideo className="object-[72%_center] md:object-center" src="/videos/lift.mp4" poster="/images/home/dish.webp" label="전복누룽지백숙의 닭고기를 젓가락으로 들어 올리는 장면" />}
        title={<>전복에 누룽지까지,<br />한 냄비에</>}
      >
        <p>백숙을 드신 뒤 누룽지 죽으로 마무리합니다. 한 마리면 보통 2~4인이 함께 드십니다.</p>
        <p className="font-serif-kr text-3xl font-bold text-white">{won(75000)}</p>
      </Scene>

      {/* 4. 메뉴와 가격 */}
      <section className="bg-background">
        <div className="grid md:grid-cols-2">
          <div className="relative min-h-[60svh] md:min-h-[100svh]">
            <LoopVideo src="/videos/boil.mp4" poster="/images/home/neungi.webp" label="능이버섯백숙이 끓는 장면" />
            <AiLabel />
          </div>
          <div className="flex flex-col justify-center px-6 py-20 md:px-14">
            <h2 data-reveal className="text-3xl font-bold md:text-4xl">석촌 대표 메뉴와 가격</h2>
            <p data-reveal className="mt-4 text-foreground-muted">
              <span className="text-gold">★</span> 표시는 대표 백숙입니다. 한방백숙과 누룽지백숙은 석촌이 직접 개발해 이어온 메뉴입니다.
            </p>
            <ul data-reveal className="mt-8 divide-y divide-border border-y border-border">
              {menus.map((menu) => (
                <li key={menu.slug} className="flex items-baseline justify-between gap-4 py-4">
                  <span className="font-serif-kr text-lg">
                    {menu.name}
                    {menu.signature && <span className="ml-1.5 text-gold">★</span>}
                  </span>
                  <span className="font-serif-kr text-xl font-bold whitespace-nowrap text-accent">{won(menu.price)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-foreground-muted">백숙류는 한 마리 기준입니다. 전복한방삼계탕은 1인 20,000원이며, 가격은 변동될 수 있습니다.</p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <Link href="/menu" className="text-accent hover:text-accent-hover">전체 메뉴 보기 →</Link>
              <Link href="/blog/namhansanseong-baeksuk-gagyeok" className="text-accent hover:text-accent-hover">인원별 가격·예산표 →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. 자리 */}
      <Scene
        ai
        media={<Photo src="/images/home/terrace.webp" alt="석촌 야외 좌석" />}
        title={<>&ldquo;단체인데<br />다 앉을 수 있나요?&rdquo;</>}
      >
        <p>실내 {business.capacity.indoorSeats}석과 야외 {business.capacity.outdoorSeats}석, 한 번에 최대 {business.capacity.maxGroupAtOnce}명까지 받습니다. {business.capacity.groupReservationLeadTime}에 전화 주세요.</p>
        <div className="flex flex-wrap gap-3">
          <PhoneCTA label="단체 예약 문의" />
          <GhostLink href="/group">단체 안내 자세히</GhostLink>
        </div>
      </Scene>

      <Scene
        media={<Photo src="/images/group-terrace.webp" alt="석촌 창가 단체석" />}
        title={<>&ldquo;부모님 모시고<br />가도 괜찮을까요?&rdquo;</>}
      >
        <p>야외 좌석은 휠체어로 이용하실 수 있습니다. 실내는 계단이 있어 도움이 필요합니다.</p>
        <p>전 좌석이 테이블과 의자라 바닥에 앉지 않아도 됩니다. 화장실은 남녀가 구분되어 있습니다.</p>
        <GhostLink href="/faq">자주 묻는 질문 보기</GhostLink>
      </Scene>

      <Scene
        media={<Photo src="/images/home/parking.webp" alt="석촌 자체 주차장" />}
        title={<>&ldquo;주차는<br />할 수 있나요?&rdquo;</>}
      >
        <p>승용차 {business.parking.capacity}대 자체 주차장이 있습니다. {business.parking.largeBusNote}</p>
        <p>산성 로타리에서 북문 방향입니다.</p>
        <GhostLink href="/location">오시는 길 보기</GhostLink>
      </Scene>

      {/* 6. 방송·인증 + 후기 */}
      <section className="bg-[#14130f] px-5 py-24 text-white">
        <div className="mx-auto max-w-5xl">
          <h2 data-reveal className="text-3xl leading-snug font-bold md:text-5xl">말로만 하지 않고<br />기록으로 보여 드립니다</h2>
          <div data-reveal-stagger className="mt-12 grid gap-8 md:grid-cols-2">
            {trustSignals.broadcasts.map((item) => (
              <figure key={item.date}>
                <div className="relative aspect-[4/3] bg-white/5">
                  <Image src={item.image} alt={item.program + " 방송 액자"} fill sizes="(min-width: 768px) 500px, 100vw" className="object-contain" />
                </div>
                <figcaption className="mt-3 text-sm text-white/75">{item.description}</figcaption>
              </figure>
            ))}
          </div>
          <dl data-reveal-stagger className="mt-16 grid grid-cols-2 gap-8 text-center md:grid-cols-4">
            {[
              { n: business.yearsInOperation + "년", l: "한자리에서 운영" },
              { n: business.reviewCount.toLocaleString("ko-KR") + "개", l: business.reviewSource + " 리뷰 (" + business.reviewCountYear + "년)" },
              { n: "2회", l: "KBS 방송 출연" },
              { n: "안심식당", l: trustSignals.certification.authority + " 인증" },
            ].map((stat) => (
              <div key={stat.l}>
                <dt className="font-serif-kr text-3xl font-bold md:text-4xl">{stat.n}</dt>
                <dd className="mt-2 text-sm text-white/60">{stat.l}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            <GhostLink href={business.naverPlaceUrl}>네이버 방문 후기 직접 보기</GhostLink>
            <GhostLink href="/media">방송·인증 이력</GhostLink>
          </div>
        </div>
      </section>

      {/* 블로그 */}
      <section className="mx-auto max-w-5xl px-4 py-20">
        <div className="flex items-end justify-between gap-4">
          <SectionHeading eyebrow="Blog" title="남한산성 백숙 이야기" />
          <Link
            href="/blog"
            className="text-sm whitespace-nowrap text-accent hover:text-accent-hover"
          >
            블로그 전체 보기 →
          </Link>
        </div>
        <ul
          data-reveal-stagger
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {latestCards.map((post) => (
            <li key={post.slug}>
              <BlogCard post={post} />
            </li>
          ))}
        </ul>
      </section>

      {/* FAQ */}
      <section className="border-y border-border bg-background-alt">
        <div className="mx-auto max-w-3xl px-4 py-20">
          <div className="flex items-end justify-between gap-4">
            <SectionHeading
              eyebrow="FAQ"
              title="남한산성 백숙 자주 묻는 질문"
            />
            <Link
              href="/faq"
              className="text-sm whitespace-nowrap text-accent hover:text-accent-hover"
            >
              전체 보기 →
            </Link>
          </div>
          <div
            data-reveal
            className="mt-8 divide-y divide-border border-y border-border"
          >
            {homeFaqs.map((faq) => (
              <details key={faq.question} className="group py-4">
                <summary className="cursor-pointer list-none font-serif-kr font-semibold text-foreground">
                  Q. {faq.question}
                </summary>
                <p className="mt-2 text-foreground-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 오시는 길 + CTA */}
      <section className="mx-auto max-w-5xl px-4 py-20">
        <SectionHeading eyebrow="Location" title="남한산성 석촌 오시는 길" />
        <div data-reveal className="mt-8 grid gap-8 md:grid-cols-2">
          <MapEmbed className="h-[320px] md:h-[420px]" />
          <div>
            <dl className="grid gap-5 text-foreground-muted sm:grid-cols-2 md:grid-cols-1">
              <div>
                <dt className="font-medium text-foreground">주소</dt>
                <dd>
                  {business.address.full} (우 {business.address.postalCode})
                </dd>
                <dd className="mt-1 text-sm">남한산성 로타리에서 북문 방향</dd>
              </div>
              <div>
                <dt className="font-medium text-foreground">전화</dt>
                <dd>
                  <a href={business.phoneHref} className="hover:text-accent">
                    {business.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-medium text-foreground">영업시간</dt>
                <dd>
                  매일 {business.openingTime} ~ {business.closingTime} ·{" "}
                  {business.facilities.waitTime}
                </dd>
              </div>
              <div>
                <dt className="font-medium text-foreground">주차·좌석</dt>
                <dd>
                  승용차 {business.parking.capacity}대 ·{" "}
                  {business.facilities.seatingStyle}
                </dd>
              </div>
            </dl>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <PhoneCTA />
              <a
                href={business.naverMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-accent hover:text-accent-hover"
              >
                네이버 지도에서 보기 →
              </a>
              <Link
                href="/location"
                className="text-sm text-accent hover:text-accent-hover"
              >
                오시는 길 자세히 →
              </Link>
            </div>
          </div>
        </div>
      </section>
      {/* 모바일 하단 고정 버튼 */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-white/10 bg-[#14130f]/95 p-2 md:hidden">
        <a href={business.phoneHref} className="flex-1 rounded-md bg-accent py-3 text-center font-medium text-accent-foreground">전화 예약</a>
        <a href={business.naverMapUrl} target="_blank" rel="noopener noreferrer" className="flex-1 rounded-md border border-white/30 py-3 text-center font-medium text-white">길찾기</a>
      </div>
      <div aria-hidden className="h-16 md:hidden" />
    </>
  );
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div data-reveal>
      <p className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.25em] text-foreground-muted uppercase">
        <span aria-hidden className="h-px w-6 bg-accent" />
        {eyebrow}
      </p>
      <h2 className="mt-3 text-2xl md:text-3xl font-bold text-foreground">
        {title}
      </h2>
    </div>
  );
}

function AiLabel() {
  return (
    <span className="absolute top-3 right-3 rounded bg-black/55 px-1.5 py-0.5 text-[10px] text-white/90">
      AI 연출 이미지
    </span>
  );
}

function LoopVideo({ src, poster, label, className = "" }: { src: string; poster?: string; label: string; className?: string }) {
  return (
    <video className={`absolute inset-0 h-full w-full object-cover ${className}`} autoPlay muted loop playsInline preload="metadata" poster={poster} aria-label={label}>
      <source src={src} type="video/mp4" />
    </video>
  );
}

function Photo({ src, alt }: { src: string; alt: string }) {
  return <Image src={src} alt={alt} fill sizes="100vw" className="object-cover" />;
}

function GhostLink({ href, children }: { href: string; children: React.ReactNode }) {
  const className = "inline-flex items-center justify-center rounded-md border border-white/40 px-6 py-3 font-medium text-white transition-colors hover:bg-white/10";
  return href.startsWith("http") ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>
  ) : (
    <Link href={href} className={className}>{children}</Link>
  );
}

/** 화면 하나에 메시지 하나: 꽉 찬 배경 + 큰 글씨. */
function Scene({ media, title, ai, children }: { media: React.ReactNode; title: React.ReactNode; ai?: boolean; children: React.ReactNode }) {
  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#14130f] text-white md:items-center">
      {media}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/10 md:bg-gradient-to-r md:from-black/85 md:via-black/45 md:to-transparent" />
      <div className="relative z-10 mx-auto w-full max-w-5xl px-5 pb-28 md:pb-0">
        <div data-reveal className="max-w-md space-y-5 text-white/85">
          <h2 className="text-3xl leading-snug font-bold text-white md:text-5xl">{title}</h2>
          {children}
        </div>
      </div>
      {ai && <AiLabel />}
    </section>
  );
}


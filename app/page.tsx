import Image from "next/image";
import { Nanum_Brush_Script } from "next/font/google";
import Link from "next/link";
import { Story } from "@/components/Story";
import { business, menus, faqs, trustSignals, visitorQuotes } from "@/lib/content";
import { getAllPosts, formatPostDate } from "@/lib/posts";
import { PhoneCTA } from "@/components/PhoneCTA";
import { MapEmbed } from "@/components/MapEmbed";
import { BlogCard, type BlogCardData } from "@/components/BlogCard";
import {
  JsonLd,
  buildRestaurantSchema,
  buildFaqPageSchema,
} from "@/lib/schema";

const brush = Nanum_Brush_Script({ weight: "400", preload: false });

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

      <Story>
        {/* 1. 대문 */}
        <section className="scene gate-scene">
          <div className="gate-stage">
          {/* 휴대폰: 문 뒤의 실내. PC에서는 다음 장면이 이 역할을 한다 */}
          <div className="gate-inside">
            <Image src="/images/home/indoor.webp" alt="" fill sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/10" />
            <div className="rise absolute inset-x-0 bottom-0 space-y-5 px-5 pb-24 text-white/85">
              <p className="text-3xl leading-snug font-bold text-white">어서 오세요,<br />자리는 넉넉합니다</p>
              <p>매일 {business.openingTime} ~ {business.closingTime} · 실내와 야외 합쳐 최대 {business.capacity.maxGroupAtOnce}명</p>
              <div className="flex flex-wrap gap-3">
                <PhoneCTA />
                <GhostLink href="/menu">메뉴·가격 보기</GhostLink>
              </div>
            </div>
            <span className="absolute top-24 right-3 rounded bg-black/55 px-1.5 py-0.5 text-[10px] text-white/90">AI 연출 이미지</span>
          </div>
          <div className="door door-l">
            <Image src="/images/home/exterior.webp" alt="석촌 매장 입구" fill priority sizes="100vw" className="object-cover" />
          </div>
          <div aria-hidden className="door door-r">
            <Image src="/images/home/exterior.webp" alt="" fill priority sizes="100vw" className="object-cover" />
          </div>
          <div className="gate-shade absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.72)_0%,rgba(0,0,0,0.5)_28%,rgba(0,0,0,0.05)_52%,rgba(0,0,0,0.55)_72%,rgba(0,0,0,0.92)_100%)]" />
          <div className="gate-shade gate-head absolute inset-x-0 top-0 px-5 pt-24 text-center">
            <div className="rise">
              <p className="text-xs tracking-[0.3em] text-white/70 uppercase">Since {business.foundedYearApprox}</p>
              <h1 className="mt-2 font-serif-kr font-bold [text-shadow:0_2px_14px_rgba(0,0,0,0.6)]">
                <span className="block text-[min(1.5rem,5.6vw)] md:text-3xl">남한산성 {business.yearsInOperation}년 전통 백숙 전문점</span>
                <span className={`${brush.className} mt-1 block text-[7.5rem] leading-none font-normal text-white [-webkit-text-stroke:1px_#fff] [text-shadow:0_3px_4px_rgba(0,0,0,0.9),0_0_22px_rgba(0,0,0,0.7)] md:text-[10rem]`}>{business.name}</span>
              </h1>
            </div>
          </div>
          <div className="gate-shade gate-title absolute inset-x-0 bottom-0 px-5 pb-24 text-center md:pb-10">
            <div className="rise">
              <p className="text-sm text-white/90 md:text-lg">안심식당 인증 · KBS 방송 2회 · 실내·야외 각 100석</p>
              <p className="mt-2 text-sm text-white/85">&ldquo;{visitorQuotes.gate.text}&rdquo; <span className="block text-xs text-white/55 md:inline">방문 후기 · {visitorQuotes.gate.visited}</span></p>
              <p className="cue mt-4 text-sm text-white/70">아래로 내리시면 문이 열립니다 ↓</p>
            </div>
          </div>
          </div>
        </section>

        {/* 2. 안으로 */}
        <Scene phoneSkip media={<Photo src="/images/home/indoor.webp" alt="석촌 실내 좌석" drift />} title={<>어서 오세요,<br />자리는 넉넉합니다</>} ai>
          <p>매일 {business.openingTime} ~ {business.closingTime} · 실내와 야외 합쳐 최대 {business.capacity.maxGroupAtOnce}명</p>
          <div className="flex flex-wrap gap-3">
            <PhoneCTA />
            <GhostLink href="/menu">메뉴·가격 보기</GhostLink>
          </div>
        </Scene>

        {/* 3. 끓는 백숙 (실제 촬영) */}
        <Scene media={<LoopVideo src="/videos/baeksuk-hero.mp4" label="석촌의 백숙이 끓고 있는 영상" />} title={<>주문하시면<br />그때부터 끓입니다</>}>
          <p className="font-serif-kr text-6xl font-bold text-white"><span data-count="30">30</span>~<span data-count="40">40</span>분</p>
          <p>출발하실 때 전화 주시면 도착 시간에 맞춰 준비합니다.</p>
          <Quote {...visitorQuotes.cooking} />
          <div><PhoneCTA label="도착 시간 알려 주기" /></div>
        </Scene>

        {/* 4. 들어 올리기 */}
        <Scene ai media={<LoopVideo className="object-[72%_center] md:object-center" src="/videos/lift.mp4" poster="/images/home/dish.webp" label="전복누룽지백숙의 닭고기를 젓가락으로 들어 올리는 장면" />} title={<>전복에 누룽지까지,<br />한 냄비에</>}>
          <p>백숙을 드신 뒤 누룽지 죽으로 마무리합니다. 한 마리면 보통 2~4인이 함께 드십니다.</p>
          <p className="font-serif-kr text-5xl font-bold text-white"><span data-count="75000">75,000</span>원</p>
          <Quote {...visitorQuotes.abalone} />
          <div><PhoneCTA label="전화로 주문 예약" /></div>
        </Scene>

        {/* 5. 메뉴와 가격 */}
        <section className="scene !items-stretch !bg-[#f4f1ea] !text-[#211f1b]">
          <div className="menu-grid grid w-full grid-rows-[32%_1fr] md:grid-cols-2 md:grid-rows-1">
            <div className="relative overflow-hidden">
              <div className="scene-media absolute inset-0">
                <LoopVideo src="/videos/boil.mp4" poster="/images/home/neungi.webp" label="능이버섯백숙이 끓는 장면" />
              </div>
              <AiLabel />
            </div>
            <div className="rise flex flex-col justify-center px-6 pt-4 pb-20 md:px-14 md:py-10">
              <h2 className="text-2xl font-bold md:text-4xl">석촌 대표 메뉴와 가격</h2>
              <ul className="rows mt-3 divide-y divide-black/10 border-y border-black/10 md:mt-8">
                {menus.map((menu) => (
                  <li key={menu.slug} className="flex items-baseline justify-between gap-4 py-1.5 md:py-3.5">
                    <span className="font-serif-kr md:text-lg">
                      {menu.name}
                      {menu.signature && <span className="ml-1.5 text-[#9c7b2f]">★</span>}
                    </span>
                    <span className="font-serif-kr text-lg font-bold whitespace-nowrap text-[#97392b] md:text-2xl">{won(menu.price)}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-[#5b5348]">★ 대표 백숙 · 한 마리 기준 · 전복한방삼계탕 1인 20,000원 · 가격은 변동될 수 있습니다.</p>
              <div className="mt-3 flex flex-wrap gap-x-6 text-sm text-[#97392b]">
                <Link href="/menu">다른 메뉴도 있나요? →</Link>
                <Link href="/blog/namhansanseong-baeksuk-gagyeok">몇 명이면 얼마예요? →</Link>
              </div>
            </div>
          </div>
        </section>

        {/* 6. 방송·인증 */}
        <section className="scene !items-center">
          <div className="rise proof mx-auto w-full max-w-5xl px-5 pt-16 pb-16 md:pb-0">
            <h2 className="text-2xl leading-snug font-bold md:text-4xl">말로만 하지 않고 기록으로 보여 드립니다</h2>
            <div className="mt-6 grid grid-cols-2 gap-3 md:gap-8">
              {trustSignals.broadcasts.map((item) => (
                <figure key={item.date}>
                  <div className="relative aspect-[4/3] max-h-[34svh] w-full">
                    <Image src={item.image} alt={item.program + " 방송 액자"} fill sizes="(min-width: 768px) 500px, 50vw" className="object-contain" />
                  </div>
                  <figcaption className="mt-2 text-xs text-white/70 md:text-sm">{item.description}</figcaption>
                </figure>
              ))}
            </div>
            <dl className="mt-6 grid grid-cols-2 gap-4 text-center md:mt-10 md:grid-cols-4">
              {[
                { c: business.yearsInOperation, u: "년", l: "한자리에서 운영" },
                { c: business.reviewCount, u: "개", l: business.reviewSource + " 리뷰 (" + business.reviewCountYear + "년)" },
                { c: 2, u: "회", l: "KBS 방송 출연" },
              ].map((stat) => (
                <div key={stat.l}>
                  <dt className="font-serif-kr text-3xl font-bold md:text-5xl"><span data-count={stat.c}>{stat.c.toLocaleString("ko-KR")}</span>{stat.u}</dt>
                  <dd className="mt-1 text-xs text-white/60 md:text-sm">{stat.l}</dd>
                </div>
              ))}
              <div>
                <dt className="font-serif-kr text-3xl font-bold md:text-5xl">안심식당</dt>
                <dd className="mt-1 text-xs text-white/60 md:text-sm">{trustSignals.certification.authority} 인증</dd>
              </div>
            </dl>
            <div className="mt-6 flex flex-wrap justify-center gap-3 md:mt-10">
              <GhostLink href={business.naverPlaceUrl}>다녀간 분들은 뭐라고 해요?</GhostLink>
              <GhostLink href="/media">방송에 뭐가 나왔어요?</GhostLink>
            </div>
          </div>
        </section>
        {/* 7. 단체 */}
        <Scene ai media={<Photo src="/images/home/group.webp" alt="석촌 실내에서 식사하는 등산객 단체" drift />} title={<>&ldquo;단체인데<br />다 앉을 수 있나요?&rdquo;</>}>
          <p className="font-serif-kr text-6xl font-bold text-white"><span data-count={business.capacity.maxGroupAtOnce}>{business.capacity.maxGroupAtOnce}</span>명</p>
          <p>실내 {business.capacity.indoorSeats}석과 야외 {business.capacity.outdoorSeats}석을 갖췄습니다. {business.capacity.groupReservationLeadTime}에 전화 주세요.</p>
          <Quote {...visitorQuotes.group} />
          <div className="flex flex-wrap gap-3">
            <PhoneCTA label="단체 예약 문의" />
            <GhostLink href="/group">단체는 어떻게 예약해요?</GhostLink>
          </div>
        </Scene>

        {/* 8. 어르신 동행 */}
        <Scene ai dim media={<Photo src="/images/home/window.webp" alt="석촌 창가 단체석" drift />} title={<>&ldquo;부모님 모시고<br />가도 괜찮을까요?&rdquo;</>}>
          <p>전 좌석이 테이블과 의자라 바닥에 앉지 않아도 됩니다.</p>
          <p>야외 좌석은 휠체어로 이용하실 수 있습니다. 실내는 계단이 있어 도움이 필요합니다.</p>
          <Quote {...visitorQuotes.parents} />
          <div className="flex flex-wrap gap-3">
            <PhoneCTA label="자리 문의하기" />
            <GhostLink href="/faq">계단이 있나요?</GhostLink>
          </div>
        </Scene>

        {/* 9. 주차 */}
        <Scene ai top dim media={<Photo src="/images/home/parking.webp" alt="석촌 자체 주차장" className="object-[24%_center] md:object-center" drift />} title={<>&ldquo;주차는<br />할 수 있나요?&rdquo;</>}>
          <p className="font-serif-kr text-6xl font-bold text-white"><span data-count={business.parking.capacity}>{business.parking.capacity}</span>대</p>
          <p>자체 주차장입니다. 산성 로타리에서 북문 방향입니다. {business.parking.largeBusNote}</p>
          <Quote {...visitorQuotes.parking} />
          <div className="flex flex-wrap gap-3">
            <GhostLink href={business.naverMapUrl}>네이버 지도로 길찾기</GhostLink>
            <GhostLink href="/location">어느 쪽에서 들어가요?</GhostLink>
          </div>
        </Scene>

        {/* 10. 처음 오는 손님 */}
        <Scene ai dim media={<Photo src="/images/home/terrace.webp" alt="석촌 야외 테라스 좌석" drift />} title={<>처음 오세요?<br />전화 한 통이면 됩니다</>}>
          <ol className="rows divide-y divide-white/20 border-y border-white/20">
            {["몇 시에 도착하는지", "몇 분이 오시는지", "어떤 메뉴를 드실지"].map((step, i) => (
              <li key={step} className="py-2"><span className="mr-3 font-serif-kr font-bold text-white">{i + 1}</span>{step}</li>
            ))}
          </ol>
          <Quote {...visitorQuotes.first} />
          <div className="flex flex-wrap gap-3">
            <PhoneCTA label={business.phone + " 전화하기"} />
            <GhostLink href="/blog/namhansanseong-yeyak">예약 꼭 해야 해요?</GhostLink>
          </div>
        </Scene>

        {/* 11. 자리 고르기 */}
        <section className="scene !items-center">
          <div className="rise mx-auto w-full max-w-3xl px-5 pt-16 pb-20 md:pt-0 md:pb-0">
            <h2 className="text-3xl leading-snug font-bold md:text-5xl">어떤 자리세요?</h2>
            <ul className="mt-6 grid gap-3 md:grid-cols-2">
              {[
                { t: "가족 식사", d: "몇 명이면 얼마인지", h: "/blog/namhansanseong-baeksuk-gagyeok" },
                { t: "부모님 모시고", d: "자리와 계단, 미리 볼 것", h: "/blog/bumonim-mosigo-namhansanseong" },
                { t: "단체·회식", d: "최대 " + business.capacity.maxGroupAtOnce + "명, 예약 방법", h: "/group" },
                { t: "등산 다녀와서", d: "산에서 내려와 먹는 백숙", h: "/blog/namhansanseong-deungsan-baeksuk" },
              ].map((item) => (
                <li key={item.t}>
                  <Link href={item.h} className="flex items-center justify-between gap-4 rounded-lg border border-white/25 px-5 py-4 transition-colors hover:bg-white/10 md:py-6">
                    <span>
                      <span className="block font-serif-kr text-xl font-bold">{item.t}</span>
                      <span className="mt-1 block text-sm text-white/65">{item.d}</span>
                    </span>
                    <span aria-hidden>→</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6"><PhoneCTA label="전화로 물어보기" /></div>
          </div>
        </section>
      </Story>

      <div className="dark bg-[#14130f] text-foreground [scroll-snap-align:start]">
      {/* 한눈에 보기 */}
      <section className="mx-auto max-w-3xl px-4 pt-20">
        <SectionHeading eyebrow="Info" title="석촌 이용 한눈에 보기" />
        <table data-reveal className="mt-8 w-full border-y border-border text-left text-sm md:text-base">
          <tbody className="divide-y divide-border">
            {[
              ["값", "백숙 한 마리 65,000~75,000원 · 전복한방삼계탕 1인 20,000원"],
              ["위치", business.address.full + " (산성 로타리에서 북문 방향)"],
              ["영업", "매일 " + business.openingTime + " ~ " + business.closingTime],
              ["예약", "전화 " + business.phone + " · 단체는 " + business.capacity.groupReservationLeadTime],
              ["조리 시간", "백숙 " + business.avgCookingTimeMinutes],
              ["좌석", "실내 " + business.capacity.indoorSeats + "석 · 야외 " + business.capacity.outdoorSeats + "석, " + business.facilities.seatingStyle],
              ["주차", "자체 주차장 " + business.parking.capacity + "대 · 대형버스는 어렵습니다"],
            ].map(([k, v]) => (
              <tr key={k}>
                <th scope="row" className="w-24 py-3 pr-3 align-top font-medium whitespace-nowrap text-foreground">{k}</th>
                <td className="py-3 text-foreground-muted">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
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
      </div>

      {/* 모바일 하단 고정 버튼 */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-white/10 bg-[#14130f]/95 p-2 md:hidden">
        <a href={business.phoneHref} className="flex-1 rounded-md bg-accent py-3 text-center font-medium text-accent-foreground">전화 예약</a>
        <a href={business.naverPlaceUrl} target="_blank" rel="noopener noreferrer" className="flex-1 rounded-md border border-white/30 py-3 text-center font-medium text-white">리뷰·사진 보기</a>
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

function Quote({ text, visited }: { text: string; visited: string }) {
  return (
    <figure className="border-l-2 border-white/50 pl-3">
      <blockquote className="font-serif-kr text-[0.95rem] leading-relaxed text-white">&ldquo;{text}&rdquo;</blockquote>
      <figcaption className="mt-1 text-xs text-white/55">네이버 방문 후기 · {visited} 방문</figcaption>
    </figure>
  );
}

function AiLabel() {
  return (
    <span className="absolute top-24 right-3 rounded bg-black/55 px-1.5 py-0.5 text-[10px] text-white/90">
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

function Photo({ src, alt, drift, className = "" }: { src: string; alt: string; drift?: boolean; className?: string }) {
  return (
    <div className={drift ? "drift absolute inset-0" : "absolute inset-0"}>
      <Image src={src} alt={alt} fill sizes="100vw" className={`object-cover ${className}`} />
    </div>
  );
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
function Scene({ media, title, ai, top, dim, phoneSkip, children }: { media: React.ReactNode; title: React.ReactNode; ai?: boolean; top?: boolean; dim?: boolean; phoneSkip?: boolean; children: React.ReactNode }) {
  return (
    <section className={`scene${top ? " !items-start md:!items-center" : ""}${phoneSkip ? " phone-skip" : ""}`}>
      <div className="scene-media absolute inset-0">{media}</div>
      <div className={`absolute inset-0 ${top ? "bg-gradient-to-b" : "bg-gradient-to-t"} from-black/90 via-black/60 to-black/10 md:bg-gradient-to-r md:via-black/45 md:from-black/85 md:via-black/45 md:to-transparent`} />
      {dim && <div className="absolute inset-0 bg-black/45 md:bg-black/20" />}
      <div className={`relative z-10 mx-auto w-full max-w-5xl px-5 ${top ? "pt-24 md:pt-0" : "pb-24 md:pb-0"}`}>
        <div className="rise max-w-md space-y-5 text-white/85">
          <h2 className="text-3xl leading-snug font-bold text-white md:text-5xl">{title}</h2>
          {children}
        </div>
      </div>
      {ai && <span className={top ? "absolute right-3 bottom-24 rounded bg-black/55 px-1.5 py-0.5 text-[10px] text-white/90 md:top-24 md:bottom-auto" : "absolute top-24 right-3 rounded bg-black/55 px-1.5 py-0.5 text-[10px] text-white/90"}>AI 연출 이미지</span>}
    </section>
  );
}


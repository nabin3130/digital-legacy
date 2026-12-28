"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import CompanyGuideShell, { selectedGuideRoute } from "./CompanyGuideShell";
import CompanyAccountSelector from "@/components/CompanyAccountSelector";
import styles from "./GoogleAccountFlow.module.css";
import GuideCompletion from "@/components/GuideCompletion";

type KnowsId = "yes" | "no";
type Audience = "mine" | "deceased";
type RouteId = "backup" | "delete" | "npay" | "download" | "delete-mine";

const officialHelpUrl = "https://help.naver.com/service/5640/contents/17441?lang=ko";
const contentBackupUrl = "https://help.naver.com/service/5640/contents/24093?lang=ko&osType=COMMONOS";
const deceasedBackupUrl = "https://help.naver.com/service/5640/contents/25616?lang=ko&osType=COMMONOS";
const withdrawalHelpUrl = "https://help.naver.com/service/5640/contents/9545?osType=COMMONOS";
const governmentCertificateUrl = "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=97400000004";
const commonDocuments: DocumentItem[] = [
  { title: "기본증명서(상세)", description: "사망신고가 완료된 뒤 온라인으로 발급할 수 있어요.", badge: "정부24에서 발급 가능", href: governmentCertificateUrl },
  { title: "가족관계증명서(상세)", description: "신청자와 고인의 가족관계를 확인할 때 사용해요.", badge: "정부24에서 발급 가능", href: governmentCertificateUrl },
  { title: "사망진단서", description: "고인의 사망 사실을 확인할 때 사용하는 서류예요.", badge: "병원에서 발급" },
];
const routes: Array<{ id: RouteId; title: string; description: string }> = [
  { id: "backup", title: "공개된 게시물을 보관하고 싶어요", description: "로그인하지 않아도 볼 수 있는 블로그 등의 게시물을 파일로 받을 수 있는지 요청해요." },
  { id: "delete", title: "고인의 네이버 계정을 없애고 싶어요", description: "필요한 서류를 준비해서 계정 탈퇴를 요청해요." },
  { id: "npay", title: "네이버페이에 남은 금액을 확인하고 싶어요", description: "상속받을 수 있는 포인트나 머니가 남아 있는지 확인해요." },
];

export default function NaverAccountFlow({ initialAudience = null }: { initialAudience?: Audience | null }) {
  const [audience, setAudience] = useState<Audience | null>(initialAudience);
  const [knowsId, setKnowsId] = useState<KnowsId | null>(null);
  const [requestedRoute, setRoute] = useState<RouteId | null>(null);

  const helpRoutes = { mine: [
    { id: "download" as const, title: "내 데이터를 보관하고 싶어요", description: "서비스별로 남겨둘 자료를 확인해요." },
    { id: "delete-mine" as const, title: "내 네이버 계정을 탈퇴하고 싶어요", description: "탈퇴 전에 자료와 연결된 서비스를 확인해요." },
  ], deceased: routes };
  const route = audience ? selectedGuideRoute(helpRoutes[audience], requestedRoute)?.id ?? null : null;

  useEffect(() => {
    function restoreFromHistory(event?: PopStateEvent) {
      const saved = event?.state?.naverAccountFlow;
      if (saved) {
        setAudience(saved.audience ?? null);
        setKnowsId(saved.knowsId ?? null);
        setRoute(saved.route ?? null);
        return;
      }
      const params = new URLSearchParams(window.location.hash.slice(1));
      const query = new URLSearchParams(window.location.search);
      const requestedAudience = query.get("audience");
      const requestedGoal = query.get("goal");
      const contextualAudience = requestedAudience === "mine" || requestedAudience === "deceased" ? requestedAudience : null;
      const savedAudience = params.get("account") as Audience | null;
      setAudience(savedAudience ?? (params.has("knows-id") ? "deceased" : contextualAudience));
      setKnowsId((params.get("knows-id") as KnowsId | null) ?? null);
      const queryGoal = new URLSearchParams(window.location.search).get("goal");
      const account = params.get("account") ?? new URLSearchParams(window.location.search).get("audience") ?? initialAudience;
      const goalRoute = account === "mine" ? (queryGoal === "delete" ? "delete-mine" : "download") : (queryGoal === "delete" ? "delete" : queryGoal === "download" ? "backup" : null);
      setRoute((params.get("route") as RouteId | null) ?? goalRoute);
    }
    restoreFromHistory();
    window.addEventListener("popstate", restoreFromHistory);
    const restoreHash = () => restoreFromHistory(new PopStateEvent("popstate", { state: window.history.state }));
    window.addEventListener("hashchange", restoreHash);
    return () => { window.removeEventListener("popstate", restoreFromHistory); window.removeEventListener("hashchange", restoreHash); };
  }, [initialAudience]);

  function navigate(next: { audience: Audience | null; knowsId?: KnowsId | null; route?: RouteId | null }) {
    const nextKnowsId = next.knowsId ?? null;
    const nextRoute = next.route ?? null;
    const params = new URLSearchParams();
    if (next.audience) params.set("account", next.audience);
    if (nextKnowsId) params.set("knows-id", nextKnowsId);
    if (nextRoute) params.set("route", nextRoute);
    const hash = params.toString() ? `#${params.toString()}` : window.location.pathname;
    window.history.pushState({ naverAccountFlow: { audience: next.audience, knowsId: nextKnowsId, route: nextRoute } }, "", hash);
    setAudience(next.audience);
    setKnowsId(nextKnowsId);
    setRoute(nextRoute);
  }

  function reset() { navigate({ audience: null }); }

  return (
    <div className={styles.page}>
      {!audience && <CompanyAccountSelector
        mine={{ title: "내 네이버 계정", description: "내 데이터와 게시물을 정리하거나 계정을 탈퇴하고 싶어요.", onSelect: () => navigate({ audience: "mine" }) }}
        deceased={{ title: "고인의 네이버 계정", description: "고인의 공개 게시물, 계정 또는 네이버페이 잔액을 정리하고 싶어요.", onSelect: () => navigate({ audience: "deceased" }) }}
      />}

      {audience && <CompanyGuideShell
        companyName="네이버"
        logo="/logos/naver.svg"
        locale="ko"
        audience={audience}
        routes={helpRoutes}
        selectedRouteId={route ?? undefined}
        onReset={reset}
        onSelectAudience={next => navigate({ audience: next, route: next === audience ? route : null, knowsId: next === audience ? knowsId : null })}
        onSelectRoute={(next, id) => navigate({ audience: next, route: id as RouteId, knowsId: next === audience ? knowsId : null })}
      >
        {audience === "mine" && <MineDetail goal={route === "delete-mine" ? "delete" : "download"} />}
      {audience === "deceased" && !knowsId && <StepShell eyebrow="고인의 네이버 계정" title="고인의 네이버 아이디를 알고 있나요?" description="네이버에 도움을 요청하려면 고인이 사용하던 네이버 아이디를 알고 있어야 해요.">
        <Choice title="네, 알고 있어요" description="필요한 도움을 선택하고 준비할 서류를 확인할게요." onClick={() => navigate({ audience: "deceased", knowsId: "yes", route })} />
        <Choice title="아니요, 모르겠어요" description="아이디를 모를 때 알아두어야 할 내용을 알려드릴게요." onClick={() => navigate({ audience: "deceased", knowsId: "no", route })} />
      </StepShell>}

      {audience === "deceased" && knowsId === "no" && <UnknownId onReset={reset} />}
      {audience === "deceased" && knowsId === "yes" && route === "backup" && <BackupDetail />}
      {audience === "deceased" && knowsId === "yes" && route === "delete" && <DeleteDetail />}
      {audience === "deceased" && knowsId === "yes" && route === "npay" && <NpayDetail />}
      </CompanyGuideShell>}
    </div>
  );
}

function StepShell({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children: React.ReactNode }) {
  return <main className={`${styles.shell} ${styles.compact}`}><p className={styles.eyebrow}>{eyebrow}</p><h1>{title}</h1><p className={styles.lead}>{description}</p><div className={styles.choices}>{children}</div></main>;
}

function Choice({ title, description, onClick }: { title: string; description: string; onClick: () => void }) {
  return <button type="button" className={styles.choice} onClick={onClick}><span><strong>{title}</strong><small>{description}</small></span></button>;
}

function UnknownId({ onReset }: { onReset: () => void }) {
  return <DetailPage eyebrow="고인의 네이버 계정" title="먼저 고인의 네이버 아이디를 확인해 주세요" intro="네이버는 가족이 고인의 아이디를 알고 있는 경우에만 사망 회원 관련 도움을 제공하고 있어요." note="가족이라도 네이버에 고인의 아이디나 비밀번호를 요청해서 받을 수는 없어요. 고인의 개인정보를 보호하기 위한 네이버의 원칙이에요." action={{ label: "처음으로 돌아가기", onClick: onReset }} />;
}

function MineDetail({ goal }: { goal: "download" | "delete" | null }) {
  if (goal === "download") return <DetailPage eyebrow="내 네이버 계정" title="내 사진과 기록을 먼저 보관해요" intro="네이버 콘텐츠 백업에서 일부 서비스의 게시글과 댓글을 파일로 저장할 수 있어요. 메일이나 마이박스 파일 등은 각 서비스의 보관 방법도 확인해 주세요." sections={[
    ["콘텐츠 백업 신청 방법", ["네이버ID > 이력관리 > 내 활동 기록 보기 > 콘텐츠 백업 메뉴로 이동해요.", "지원되는 서비스와 콘텐츠 유형을 선택하고 연락처를 확인한 뒤 신청해요.", "생성된 파일은 생성일로부터 7일 이내에 내려받아 안전한 곳에 보관해요."]],
    ["먼저 확인할 곳", ["블로그와 카페에 남긴 게시물", "메일과 주소록", "마이박스에 저장한 사진과 파일"]],
    ["계정을 탈퇴할 예정이라면", ["필요한 자료를 먼저 저장해요.", "공개 게시물은 탈퇴 후에도 남을 수 있으므로 삭제 여부를 확인해요.", "파일이 안전하게 열리는지 확인한 뒤 다음 절차로 이동해요."]],
  ]} note="콘텐츠 백업은 계정 소유자 본인만 신청할 수 있고 일부 서비스만 지원해요. 모든 네이버 데이터가 포함되는 것은 아니에요." link={{ label: "네이버 콘텐츠 백업 신청 안내", href: contentBackupUrl }} />;
  if (goal === "delete") return <DetailPage eyebrow="내 네이버 계정" title="내 네이버 계정을 탈퇴해요" intro="필요한 자료와 연결된 서비스를 먼저 확인한 뒤 회원 탈퇴를 진행해요." warning="탈퇴한 아이디와 삭제된 데이터는 복구할 수 없어요." sections={[
    ["탈퇴 전에 확인할 것", ["남겨둘 메일, 게시물, 사진과 파일", "네이버페이 잔액과 정기 결제 중인 서비스", "네이버 계정으로 로그인한 다른 서비스"]],
    ["진행 순서", ["필요한 자료를 먼저 저장해요.", "유료 서비스와 결제를 정리해요.", "다른 서비스의 로그인 방법을 바꾼 뒤 탈퇴해요."]],
  ]} link={{ label: "네이버 회원 탈퇴 안내 확인하기", href: withdrawalHelpUrl }} />;
  return <DetailPage eyebrow="내 네이버 계정" title="내 네이버 계정을 차근차근 정리해요" intro="지금 사용하고 있는 네이버 계정에서 남겨둘 자료와 연결된 서비스를 하나씩 확인해요." sections={[
    ["먼저 확인할 것", ["남겨둘 메일, 게시물, 사진과 파일", "네이버페이 잔액과 정기 결제 중인 서비스", "네이버 계정으로 로그인한 다른 서비스"]],
    ["계정을 탈퇴하려면", ["필요한 자료를 먼저 저장해요.", "이용 중인 유료 서비스와 결제를 정리해요.", "다른 서비스의 로그인 방법을 바꾼 뒤 탈퇴를 진행해요."]],
  ]} note="계정을 탈퇴하면 아이디와 데이터는 다시 복구하기 어려울 수 있어요. 필요한 자료를 모두 확인한 뒤 진행해 주세요." />;
}

function BackupDetail() {
  return <DetailPage eyebrow="공개 게시물 보관" title="공개된 게시물의 백업을 요청해요" intro="로그인하지 않아도 누구나 볼 수 있는 고인의 블로그 게시물 등을 파일로 받을 수 있는지 네이버에 요청할 수 있어요." warning="유족은 고인의 계정으로 본인용 콘텐츠 백업을 대신 신청할 수 없어요. 메일이나 비공개 게시물, 고인의 아이디와 비밀번호는 제공되지 않아요." sections={[["공개 자료 제공 요청", ["가족이 고인의 아이디를 알고 있다면 고객센터에 별도로 공개 자료 제공을 요청할 수 있어요.", "본인용 콘텐츠 백업 파일 제공과 유족의 공개 자료 요청은 별개의 절차예요."]], ["준비할 서류", ["고인의 사망 사실을 확인할 수 있는 서류", "신청자와 고인의 가족관계를 확인할 수 있는 서류", "네이버가 요청하는 동의서"]]]} documents={commonDocuments} note="공개 자료 제공 요청은 사망자 아이디 탈퇴 도움말을 통해 고객센터에 문의할 수 있어요." sourceLink={{ label: "사망한 이용자의 콘텐츠 백업 안내", href: deceasedBackupUrl }} link={{ label: "네이버에 공개 자료 제공 요청하기", href: officialHelpUrl }} />;
}

function DeleteDetail() {
  return <DetailPage eyebrow="고인의 계정 삭제" title="고인의 네이버 계정 삭제를 요청해요" intro="고인의 사망 사실과 가족관계를 확인할 수 있는 서류를 제출하면 네이버에 계정 삭제를 요청할 수 있어요." warning="계정이 삭제되면 아이디와 데이터는 다시 복구할 수 없어요. 보관할 공개 게시물이 있다면 백업을 먼저 요청해 주세요." sections={[
    ["준비할 서류", ["고인의 사망 사실을 확인할 수 있는 서류", "신청자와 고인의 가족관계를 확인할 수 있는 서류", "네이버가 요청하는 동의서", "경우에 따라 상속관계를 확인할 추가 서류"]],
    ["서류를 제출할 때", ["공공기관에서 발급받은 서류를 준비해요.", "주민등록번호 뒤 7자리는 반드시 가려 주세요.", "가리지 않은 서류는 바로 파기되어 다시 접수해야 해요."]],
  ]} documents={commonDocuments} link={{ label: "네이버에 계정 탈퇴 요청하기", href: officialHelpUrl }} />;
}

function NpayDetail() {
  return <DetailPage eyebrow="네이버페이 포인트·머니" title="상속할 수 있는 금액이 남아 있는지 확인해요" intro="고인의 계정에 상속할 수 있는 네이버페이 포인트나 머니가 남아 있는지 네이버에 조회를 요청할 수 있어요." sections={[
    ["준비할 서류", ["고인의 사망 사실을 확인할 수 있는 서류", "신청자와 고인의 가족관계를 확인할 수 있는 서류", "네이버가 추가로 요청하는 상속 관련 서류"]],
    ["알아둘 점", ["계정을 탈퇴하지 않고 네이버페이 잔액만 환급받고 싶다면 네이버페이 고객센터에 따로 문의해야 해요."]],
  ]} documents={commonDocuments} link={{ label: "네이버페이 잔액 확인 방법 보기", href: officialHelpUrl }} />;
}

type Section = [string, string[]];
type DocumentItem = { title: string; description: string; badge: string; href?: string };
function DetailPage({ eyebrow, title, intro, warning, note, sections = [], documents, link, sourceLink, action }: { eyebrow: string; title: string; intro: string; warning?: string; note?: string; sections?: Section[]; documents?: DocumentItem[]; link?: { label: string; href: string }; sourceLink?: { label: string; href: string }; action?: { label: string; onClick: () => void } }) {
  return <main className={`${styles.shell} ${styles.compact} ${styles.detail}`}><p className={styles.eyebrow}>{eyebrow}</p><h1>{title}</h1><p className={styles.lead}>{intro}</p>{warning && <div className={styles.warning}><strong>먼저 확인해 주세요</strong><p>{warning}</p></div>}{sections.length > 0 && <div className={styles.sections}>{sections.map(([heading, items]) => <section key={heading}><h2>{heading}</h2><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></section>)}</div>}{documents && <DocumentGuide documents={documents} />}{note && <p className={styles.note}>{note}</p>}{sourceLink && <p><a className={styles.commonDocumentsLink} href={sourceLink.href} target="_blank" rel="noopener noreferrer">{sourceLink.label} →</a></p>}{link && <section className={styles.officialHandoff}><h2>공식 사이트로 이동하면</h2><ul><li>{documents?"신청자 정보와 증빙서류 제출 화면이 열릴 수 있어요.":"네이버 계정 로그인이 필요할 수 있어요."}</li><li>네이버 정책에 따라 추가 확인 단계가 표시될 수 있어요.</li><li>이 사이트는 계정 비밀번호나 증빙서류를 받거나 저장하지 않아요.</li></ul></section>}<div className={styles.actions}>{action && <button type="button" className={styles.secondary} onClick={action.onClick}>{action.label}</button>}{link && <a className={styles.primary} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>}</div><GuideCompletion company="네이버" task={title} href="/company/naver" /></main>;
}

function DocumentGuide({ documents }: { documents: DocumentItem[] }) {
  return <section className={styles.documentGuide}><h2>서류는 여기에서 준비할 수 있어요</h2><p>네이버가 요청하는 서류를 확인한 뒤 필요한 것만 준비해 주세요.</p><div className={styles.documentList}>{documents.map((document) => <article className={styles.documentItem} key={document.title}><span className={styles.documentIcon} aria-hidden="true">{document.href ? "📄" : "🏥"}</span><div><h3>{document.title}</h3><p>{document.description}</p></div>{document.href ? <a className={styles.documentBadge} href={document.href} target="_blank" rel="noopener noreferrer">{document.badge}</a> : <span className={styles.documentBadge}>{document.badge}</span>}</article>)}</div><Link className={styles.commonDocumentsLink} href="/prepare#documents">준비서류에서 발급 방법 보기 →</Link></section>;
}

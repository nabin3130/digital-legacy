import { getAddedSteps } from "./new-company-content";
import type {ApplicationStep} from "@/components/ApplicationStepsView";
import type {CompanyPolicy} from "@/lib/types";

const names:Record<string,string>={kakao:"카카오",samsung:"삼성",meta:"페이스북",instagram:"인스타그램"};
const links:Record<string,Partial<Record<"download"|"delete"|"deceased"|"memorial",string>>>={
  meta:{download:"https://www.facebook.com/help/212802592074644/?locale=ko_KR",delete:"https://www.facebook.com/help/224562897555674/?locale=ko_KR",deceased:"https://www.facebook.com/help/1518259735093203/?locale=ko_KR",memorial:"https://www.facebook.com/help/requestmemorialization?locale=ko_KR"},
  instagram:{download:"https://help.instagram.com/181231772500920?locale=ko_KR",delete:"https://help.instagram.com/139886812848894?locale=ko_KR",deceased:"https://www.facebook.com/help/instagram/264154560391256?locale=ko_KR",memorial:"https://help.instagram.com/231764660354188?locale=ko_KR"},
  samsung:{download:"https://account.samsung.com/",delete:"https://account.samsung.com/",deceased:"https://digital-legacy.samsung.com/",memorial:"https://digital-legacy.samsung.com/"},
  kakao:{download:"https://privacy.kakao.com/main?lang=ko",delete:"https://accounts.kakao.com/weblogin/account/info",deceased:"https://cs.kakao.com/helps_html/1073209974?locale=ko",memorial:"https://cs.kakao.com/helps_html/1073209596?locale=ko"}
};

export function getCompanySteps(company:CompanyPolicy):ApplicationStep[]{
  const added = getAddedSteps(company.slug);
  if (added) return added;
  const name=names[company.slug]??company.company;
  const fallback=company.policyLink??"/services";
  const urls=links[company.slug]??{};
  const documents=company.requiredDocs.join(", ");
  const legacyPermissions: Record<string, { title: string; url: string; notes: string }> = {
    meta: { title: "기념 계정 관리자 권한 확인하기", url: "https://www.facebook.com/help/1568013990080948?locale=ko_KR", notes: "기본 프로필에 생전에 지정된 관리자만 공유 콘텐츠 사본을 내려받을 수 있으며, 고인이 다운로드 권한을 허용한 경우에 한합니다. 고인의 계정 로그인과 비공개 메시지 열람은 할 수 없어요." },
    instagram: { title: "기념 계정 관리자 권한 확인하기", url: "https://srt.facebook.com/help/instagram/2936528529862624/", notes: "지정 관리자는 프로필 사진과 태그를 관리할 수 있어요. 생전에 허용된 경우 공유 콘텐츠 사본도 내려받을 수 있지만, 고인의 메시지 열람이나 대신 게시·메시지 발송은 불가능해요. 공식 안내는 영어입니다." },
  };
  const permission = legacyPermissions[company.slug];
  const planning: Partial<Record<string, { title: string; description: string; url: string; notes: string }>> = {
    meta: { title: "기념 계정 관리자 또는 사후 삭제 설정", description: "기본 프로필의 사후 처리 방법을 선택해요.", url: "https://www.facebook.com/help/103897939701143/?locale=ko_KR", notes: "기본 프로필만 기념 계정 관리자를 지정하거나 추모 계정으로 전환할 수 있어요. 사후 계정 삭제를 선택하면 기본 프로필과 모든 추가 프로필도 삭제돼요. 지정 관리자에게 공유 콘텐츠 사본 다운로드 권한을 허용할 수 있어요." },
    instagram: { title: "기념 계정 관리자 또는 사후 삭제 설정", description: "사후 프로필 관리자를 지정하거나 계정 삭제를 선택해요.", url: "https://www.facebook.com/help/instagram/1401340471077706?locale=ko_KR", notes: "설정은 계정 센터 또는 Meta 계정 설정에서 확인해요. 기념 계정 관리자에게 공유 콘텐츠 다운로드 권한을 미리 부여할 수 있어요." },
    samsung: { title: "장기 미사용 계정과 데이터 보관 정책 확인", description: "삼성 계정과 삼성 클라우드의 장기 미사용 조건을 확인해요.", url: "https://policies.account.samsung.com/terms?appKey=j5p7ll8g33&applicationRegion=kor&language=kor&type=TC", notes: "삼성 계정은 24개월 넘게 사용하지 않으면 삭제 대상이 될 수 있으며 예외 계정이 있어요. 별도 보관 기간이 고지되지 않은 삼성 클라우드의 경우 12개월 넘게 사용하지 않은 서비스·콘텐츠는 30일 전 통지 후 삭제될 수 있어요(유료 서비스 제외). 기기 백업이 1년 이상 없으면 해당 백업도 삭제될 수 있어요. 디지털 유산 계정의 1년 유효기간과는 별개의 정책이에요." },
  };
  const plan = planning[company.slug];
  const memorialNotes: Record<string, string> = {
    meta: "기본 프로필만 기념 계정으로 전환할 수 있어요. 고인이 유일한 관리자인 페이지는 유효한 추모 요청 접수 시 삭제되고, 그룹은 일시 중단돼요. 생전에 사후 삭제를 선택했다면 추가 프로필을 포함하여 계정이 삭제돼요.",
    instagram: "미리 지정된 관리자가 프로필 사진과 태그를 관리할 수 있어요. 생전에 다운로드 권한을 허용한 경우 공유 콘텐츠 사본을 받을 수 있어요. 누구도 고인의 계정에 로그인하거나 메시지를 열람할 수 없어요.",
    kakao: "대리인은 사망 증빙으로 추모 프로필을 신청할 수 있지만, 환불과 계정 탈퇴는 별도 직계가족 신청이 필요해요. 직계가족이 환불도 원한다면 통장 사본을 추가로 준비하고 신청서의 마스킹 기준을 확인하세요.",
  };
  return[
    {id:1,company:name,journey:"pre_death",link_type:"guide",title:`내 ${name} 데이터 다운로드`,description:"사진, 게시물과 이용 기록의 사본을 받을 수 있는지 확인해요.",url:urls.download??fallback,required_documents:null,sort_order:1,notes:"서비스와 계정 상태에 따라 내려받을 수 있는 데이터가 달라질 수 있어요."},
    {id:2,company:name,journey:"pre_death",link_type:"guide",title:`내 ${name} 계정 삭제·해지`,description:"필요한 기록을 먼저 보관한 뒤 계정 종료 절차를 확인해요.",url:urls.delete??fallback,required_documents:null,sort_order:2,notes:"삭제가 완료되면 계정과 데이터는 복구하기 어려울 수 있어요."},
    ...(plan ? [{id:6,company:name,journey:"pre_death" as const,link_type:"guide",title:plan.title,description:plan.description,url:plan.url,required_documents:null,sort_order:3,notes:plan.notes}] : []),
    {id:3,company:name,journey:"post_death",link_type:"request",title:`고인의 ${name} 계정 정리`,description:"고인의 계정을 삭제하거나 이용을 종료할 때 필요한 도움을 확인해요.",url:urls.deceased??fallback,required_documents:documents,sort_order:1,notes:company.limitations.join(" ")},
    {id:4,company:name,journey:"post_death",link_type:permission?"guide":"request",title:permission?.title??`고인의 ${name} 기록 보존·다운로드`,description:permission?"생전에 지정된 기념 계정 관리자가 보존할 수 있는 콘텐츠를 확인해요.":"공개 게시물이나 제공 가능한 데이터의 보존 방법을 확인해요.",url:permission?.url??urls.deceased??fallback,required_documents:permission?null:documents,sort_order:2,notes:permission?.notes??(company.slug==="samsung"?"접근 코드 및 사망 증빙이 필요하며 승인된 디지털 유산 계정은 1년 동안 유효해요. 데이터가 만료되기 전에 내려받아 주세요.":"개인 메시지와 로그인 정보는 제공되지 않을 수 있어요.")},
    ...(company.memorialAccount==="yes"?[{id:5,company:name,journey:"post_death" as const,link_type:"request",title:`${name} 추모 계정 전환`,description:"고인의 계정을 추모 상태로 보존하는 공식 절차를 확인해요.",url:urls.memorial??urls.deceased??fallback,required_documents:documents,sort_order:3,notes:memorialNotes[company.slug]??"추모 계정의 기능과 관리 권한은 서비스 정책에 따라 제한돼요."}]:[])
  ];
}


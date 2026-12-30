import type { CompanyPolicy } from "./types";
import type { EnglishAction, EnglishCompany } from "./company-en";
import type { ApplicationStep } from "../components/ApplicationStepsView";

const entries = [
  {
    "slug": "microsoft",
    "ko": "마이크로소프트",
    "en": "Microsoft",
    "mark": "M",
    "cats": [
      "cloud",
      "devices"
    ],
    "keywords": [
      "마이크로소프트",
      "마소",
      "Microsoft",
      "MS",
      "OneDrive",
      "원드라이브",
      "Outlook",
      "아웃룩",
      "Hotmail",
      "Microsoft 365",
      "Xbox",
      "엑스박스"
    ],
    "records": [
      "원드라이브 파일, 사진, 아웃룩 메일",
      "OneDrive files, photos, Outlook mail"
    ],
    "summary": [
      "원드라이브 유산 관리자와 사후 접근 안내",
      "OneDrive digital legacy and access after death"
    ],
    "policy": [
      "원드라이브 디지털 유산",
      "OneDrive Digital Legacy"
    ],
    "desc": [
      "원드라이브에서 신뢰할 수 있는 연락처에 파일과 사진의 읽기 전용 접근을 맡길 수 있습니다. 설정하지 않았다면 마이크로소프트는 일반적으로 계정 정보를 제공하지 않으며, 법원 명령 등 정식 법적 절차를 검토합니다.",
      "OneDrive lets a trusted contact obtain read-only access to files and photos. Without this setup, Microsoft generally does not provide account information and may consider formal legal process."
    ],
    "services": [
      "OneDrive",
      "Outlook",
      "Microsoft 365",
      "Xbox"
    ],
    "platform": "Microsoft Account / OneDrive",
    "status": [
      "yes",
      "unknown",
      "unknown",
      "partial",
      "partial",
      "partial"
    ],
    "support": [
      "확인 필요",
      "조건부 지원",
      "확인 필요"
    ],
    "own": [
      "지원",
      "지원",
      "확인 필요"
    ],
    "docs": [
      "사전 지정 시 접근 코드 및 연락처 본인의 Microsoft 계정",
      "미지정 시 유효한 법원 명령 등 정식 법적 절차"
    ],
    "available": [
      "원드라이브 파일과 사진 읽기 전용 접근"
    ],
    "unavailable": [
      "계정 전체 접근 권한 보장",
      "비밀번호 제공"
    ],
    "limits": [
      "개인 원드라이브에 한정되며 다른 마이크로소프트 서비스 전체에 대한 접근 권한이 아닙니다.",
      "일반 계정은 2년간 활동이 없으면 만료될 수 있으며 예외가 있습니다."
    ],
    "mine": [
      {
        "id": "plan",
        "order": 3,
        "ko": {
          "title": "원드라이브에 유산 관리 연락처를 지정하고 싶어요",
          "description": "파일과 사진을 맡길 사람을 미리 지정해요.",
          "guidance": "원드라이브 웹 설정에서 디지털 레거시를 선택하고 신뢰할 연락처의 이메일을 초대하세요. 연락처가 수락하면 접근 코드를 생성해 안전하게 공유하세요. 지정된 사람은 본인 Microsoft 계정이 필요해요.",
          "url": "https://support.microsoft.com/ko-kr/onedrive/preserve-your-digital-legacy-with-onedrive",
          "docs": []
        },
        "en": {
          "title": "Set up a trusted contact",
          "description": "Plan read-only access to your OneDrive files.",
          "guidance": "In OneDrive web settings, select Digital Legacy and invite a trusted contact by email. After acceptance, generate and securely share the access code. The contact needs their own Microsoft account.",
          "url": "https://support.microsoft.com/en-us/onedrive/preserve-your-digital-legacy-with-onedrive"
        },
        "kind": "guide"
      },
      {
        "id": "download",
        "order": 1,
        "ko": {
          "title": "내 원드라이브 파일을 보관하고 싶어요",
          "description": "중요한 파일과 사진을 미리 내려받아요.",
          "guidance": "본인 원드라이브에 로그인하여 필요한 파일을 선택하고 다운로드하세요.",
          "url": "https://onedrive.live.com/",
          "docs": []
        },
        "en": {
          "title": "Back up my OneDrive files",
          "description": "Keep a copy of important files and photos.",
          "guidance": "Sign in to your own OneDrive account and download the files you need.",
          "url": "https://onedrive.live.com/"
        },
        "kind": "guide"
      },
      {
        "id": "delete",
        "order": 2,
        "ko": {
          "title": "내 마이크로소프트 계정을 닫고 싶어요",
          "description": "중요한 기록과 연결된 서비스를 확인해요.",
          "guidance": "계정 종료 전에 원드라이브 파일, 메일, 구독 및 연결 서비스의 영향을 확인하세요. 계정 관리에서 종료 절차를 확인하세요.",
          "url": "https://account.microsoft.com/",
          "docs": []
        },
        "en": {
          "title": "Close my Microsoft account",
          "description": "Check your files and connected services first.",
          "guidance": "Before closing your account, check OneDrive, email, subscriptions, and connected services. Review the account closure options.",
          "url": "https://account.microsoft.com/"
        },
        "kind": "guide"
      }
    ],
    "deceased": [
      {
        "id": "download",
        "order": 2,
        "ko": {
          "title": "원드라이브 접근 코드가 있어요",
          "description": "지정된 연락처로 파일과 사진에 접근해요.",
          "guidance": "본인의 Microsoft 계정으로 원드라이브에 로그인하고 디지털 레거시에서 접근 요청을 선택하세요. 공유받은 코드를 입력하면 공식 안내상 72시간 후 읽기 전용 접근이 가능해요.",
          "url": "https://support.microsoft.com/ko-kr/onedrive/preserve-your-digital-legacy-with-onedrive",
          "docs": [
            "접근 코드",
            "신뢰할 연락처 본인의 Microsoft 계정"
          ]
        },
        "en": {
          "title": "I have a OneDrive legacy access code",
          "description": "Request access as the designated trusted contact.",
          "guidance": "Sign in using your own Microsoft account, select Digital Legacy and request access. Enter the shared code; the official guide specifies a 72-hour wait before read-only access.",
          "url": "https://support.microsoft.com/en-us/onedrive/preserve-your-digital-legacy-with-onedrive"
        },
        "kind": "guide"
      },
      {
        "id": "legal",
        "order": 3,
        "ko": {
          "title": "접근 코드가 없어요",
          "description": "계정 정보의 법적 요청 가능성을 확인해요.",
          "guidance": "일반적으로 계정 소유자가 아닌 사람에게 정보가 제공되지 않아요. 유효한 법원 명령 등의 정식 송달 후 Microsoft가 법적 공개 가능성을 검토하며, 제공이 보장되지는 않아요. 한국 전용 추가 서류나 신청 양식은 확인되지 않았어요.",
          "url": "https://support.microsoft.com/ko-kr/accounts-billing/manage/accessing-outlook-com-onedrive-and-other-microsoft-services-when-someone-has-died",
          "docs": []
        },
        "en": {
          "title": "I do not have a legacy code",
          "description": "Review the formal legal request route.",
          "guidance": "Microsoft generally does not disclose account information to non-owners. It may consider a valid court order formally served on the registered agent; disclosure is not guaranteed. No Korea-specific form or document list was verified.",
          "url": "https://support.microsoft.com/en-us/accounts-billing/manage/accessing-outlook-com-onedrive-and-other-microsoft-services-when-someone-has-died"
        },
        "kind": "guide"
      },
      {
        "id": "delete",
        "order": 1,
        "ko": {
          "title": "고인의 계정은 어떻게 정리되나요?",
          "description": "사망 신고와 장기 미사용 정책을 확인해요.",
          "guidance": "Microsoft 공식 한국어 안내에서는 사망을 따로 통지할 필요가 없으며 일반 계정은 2년간 활동이 없으면 만료된다고 설명해요. 별도 유족 삭제 신청 양식은 확인되지 않았어요.",
          "url": "https://support.microsoft.com/ko-kr/accounts-billing/manage/accessing-outlook-com-onedrive-and-other-microsoft-services-when-someone-has-died",
          "docs": []
        },
        "en": {
          "title": "What happens to the account?",
          "description": "Review the inactivity and closure guidance.",
          "guidance": "Microsoft’s Korean guidance says notification of death is not required and accounts generally expire after two years of inactivity. A dedicated family deletion form was not verified.",
          "url": "https://support.microsoft.com/en-us/accounts-billing/manage/accessing-outlook-com-onedrive-and-other-microsoft-services-when-someone-has-died"
        },
        "kind": "guide"
      }
    ]
  },
  {
    "slug": "tiktok",
    "ko": "틱톡",
    "en": "TikTok",
    "mark": "T",
    "cats": [
      "social",
      "content"
    ],
    "keywords": [
      "틱톡",
      "TikTok",
      "틱톡 영상",
      "숏폼"
    ],
    "records": [
      "영상, 게시물, 계정 정보",
      "Videos, posts, account data"
    ],
    "summary": [
      "계정 관리와 데이터 백업 안내",
      "Account management and data backup"
    ],
    "policy": [
      "계정·데이터 관리",
      "Account and data management"
    ],
    "desc": [
      "본인 계정의 데이터 다운로드, 비활성화 및 삭제를 안내합니다. 유산 관리 기능의 국내 제공 여부와 유족 전용 요청 절차는 공식 자료로 확인되지 않았습니다.",
      "TikTok provides own-account data downloads, deactivation, and deletion. Availability of legacy-contact features in Korea and a dedicated family request route are not verified."
    ],
    "services": [
      "TikTok"
    ],
    "platform": "TikTok",
    "status": [
      "unknown",
      "unknown",
      "unknown",
      "unknown",
      "unknown",
      "unknown"
    ],
    "support": [
      "확인 필요",
      "확인 필요",
      "확인 필요"
    ],
    "own": [
      "지원",
      "지원",
      "확인 필요"
    ],
    "docs": [],
    "available": [
      "본인 데이터 요청",
      "본인 계정 비활성화·삭제"
    ],
    "unavailable": [],
    "limits": [
      "국내 유산 관리 기능과 유족 전용 신청서 및 필수 서류는 확인되지 않았습니다."
    ],
    "mine": [
      {
        "id": "download",
        "order": 1,
        "ko": {
          "title": "내 틱톡 데이터를 다운로드하고 싶어요",
          "description": "계정 설정에서 데이터 사본을 요청해요.",
          "guidance": "앱 프로필의 설정 및 개인정보에서 내 데이터 다운로드 항목을 찾아 요청하세요. 서버에 저장되지 않은 초안 등은 별도로 보관하세요.",
          "url": "https://support.tiktok.com/ko/",
          "docs": []
        },
        "en": {
          "title": "Download my TikTok data",
          "description": "Request a copy in your account settings.",
          "guidance": "Find Download your data in the app’s account settings. Save local drafts separately; not all content is stored on TikTok’s servers.",
          "url": "https://support.tiktok.com/en/"
        },
        "kind": "guide"
      },
      {
        "id": "delete",
        "order": 2,
        "ko": {
          "title": "내 틱톡 계정을 삭제하고 싶어요",
          "description": "비활성화 또는 영구 삭제를 선택해요.",
          "guidance": "프로필 → 메뉴 → 설정 및 개인정보 → 계정 → 계정 비활성화 또는 삭제로 이동하세요. 먼저 필요한 기록을 보관하세요.",
          "url": "https://support.tiktok.com/ko/",
          "docs": []
        },
        "en": {
          "title": "Delete my TikTok account",
          "description": "Choose deactivation or deletion.",
          "guidance": "Go to Profile > Menu > Settings and privacy > Account > Deactivate or delete account. Back up important records first.",
          "url": "https://support.tiktok.com/en/"
        },
        "kind": "guide"
      }
    ],
    "deceased": [
      {
        "id": "delete",
        "order": 1,
        "ko": {
          "title": "고인의 틱톡 계정을 정리하고 싶어요",
          "description": "유족 요청이 가능한지 공식 고객센터에 확인해요.",
          "guidance": "한국에서 이용 가능한 사망자 전용 삭제 신청서와 필요 서류는 아직 확인하지 못했어요. 고객센터에서 해당 계정의 주소와 요청 상황을 설명하고 가능한 절차를 문의하세요.",
          "url": "https://support.tiktok.com/ko/",
          "docs": []
        },
        "en": {
          "title": "Ask about a deceased person’s TikTok account",
          "description": "Check available options with official support.",
          "guidance": "A dedicated deceased-account deletion form and required documents for Korea have not been verified. Ask support about the available procedure, providing the profile URL and relevant circumstances.",
          "url": "https://support.tiktok.com/en/"
        },
        "kind": "inquiry"
      },
      {
        "id": "download",
        "order": 2,
        "ko": {
          "title": "고인의 영상이나 기록을 보존하고 싶어요",
          "description": "유족에게 제공되는 데이터 범위를 확인해요.",
          "guidance": "2026년 유산 관리 기능 도입 보도가 있으나 국내 적용과 유족 데이터 제공 범위는 공식 확인되지 않았어요. 계정 접근이나 영상 제공이 가능하다고 보장할 수 없어요.",
          "url": "https://support.tiktok.com/ko/",
          "docs": []
        },
        "en": {
          "title": "Ask about preserving a deceased person’s videos",
          "description": "Check the family-access options.",
          "guidance": "Legacy-account features were reported in 2026, but Korea availability and access rights are not officially verified. Access to the account or videos is not guaranteed.",
          "url": "https://support.tiktok.com/en/"
        },
        "kind": "inquiry"
      }
    ]
  },
  {
    "slug": "snapchat",
    "ko": "스냅챗",
    "en": "Snapchat",
    "mark": "S",
    "cats": [
      "social",
      "messenger"
    ],
    "keywords": [
      "스냅챗",
      "Snapchat",
      "Snap",
      "스냅",
      "Memories"
    ],
    "records": [
      "사진, 동영상, Memories",
      "Photos, videos, Memories"
    ],
    "summary": [
      "사진 백업 및 사망한 사용자 계정 안내",
      "Memories backup and deceased-account guidance"
    ],
    "policy": [
      "사망 사용자 계정 안내",
      "Deceased-account guidance"
    ],
    "desc": [
      "스냅챗은 개인정보 보호를 이유로 고인의 계정 접근 권한을 부여하지 않는다고 안내합니다. 계정 관리 요청은 계정에 연결된 인증된 이메일을 요구합니다.",
      "Snapchat says it cannot grant access to the account of someone who died. Account management requests require a verified email associated with the account."
    ],
    "services": [
      "Snapchat",
      "Memories"
    ],
    "platform": "Snapchat",
    "status": [
      "unknown",
      "unknown",
      "unknown",
      "no",
      "no",
      "unknown"
    ],
    "support": [
      "확인 필요",
      "지원하지 않음",
      "확인 필요"
    ],
    "own": [
      "지원",
      "지원",
      "확인 필요"
    ],
    "docs": [],
    "available": [
      "본인 데이터·Memories 다운로드",
      "본인 계정 삭제"
    ],
    "unavailable": [
      "고인 계정 접근 권한 제공"
    ],
    "limits": [
      "유족 전용 삭제 신청 및 사망증명서 제출 절차는 확인되지 않았습니다."
    ],
    "mine": [
      {
        "id": "download",
        "order": 1,
        "ko": {
          "title": "내 스냅챗 사진을 보관하고 싶어요",
          "description": "Memories 또는 계정 데이터를 내려받아요.",
          "guidance": "본인 계정 포털에서 My Data를 선택하고 필요한 항목이나 Memories를 선택해 요청하세요. 완료 안내를 받은 뒤 내려받으세요.",
          "url": "https://help.snapchat.com/hc/en-us/articles/7012305371156",
          "docs": []
        },
        "en": {
          "title": "Download my Snapchat data",
          "description": "Save Memories and other available data.",
          "guidance": "In the account portal, select My Data and choose the relevant data or Memories. Submit the request and download the export when notified.",
          "url": "https://help.snapchat.com/hc/en-us/articles/7012305371156"
        },
        "kind": "guide"
      },
      {
        "id": "delete",
        "order": 2,
        "ko": {
          "title": "내 스냅챗 계정을 삭제하고 싶어요",
          "description": "공식 계정 포털에서 삭제를 신청해요.",
          "guidance": "계정 포털에서 Delete My Account를 선택하고 본인 비밀번호로 확인하세요. 일반 안내 기준으로 30일간 비활성화되고 이후 30일이 지나면 영구 삭제돼요. 지역별 예외가 있어요.",
          "url": "https://help.snapchat.com/hc/en-us/articles/7012328360596",
          "docs": []
        },
        "en": {
          "title": "Delete my Snapchat account",
          "description": "Use the official account portal.",
          "guidance": "Select Delete My Account and confirm with your password. The general policy provides 30 days of deactivation followed by permanent deletion after another 30 days; regional exceptions apply.",
          "url": "https://help.snapchat.com/hc/en-us/articles/7012328360596"
        },
        "kind": "guide"
      }
    ],
    "deceased": [
      {
        "id": "delete",
        "order": 1,
        "ko": {
          "title": "고인의 스냅챗 계정을 정리하고 싶어요",
          "description": "사망 사용자 관련 공식 안내를 확인해요.",
          "guidance": "스냅챗은 고인의 계정 접근 권한을 제공하지 않고 인증된 계정 이메일의 요청만 받는다고 안내해요. 유족 전용 삭제 양식 및 필요 서류는 확인되지 않았어요. 타인 계정에 임의로 로그인하지 말고 공식 안내를 확인하세요.",
          "url": "https://help.snapchat.com/hc/en-gb/articles/27504454933908",
          "docs": []
        },
        "en": {
          "title": "Review options for a deceased person’s account",
          "description": "Read Snapchat’s official guidance.",
          "guidance": "Snapchat does not grant account access and says it accepts requests from an associated verified email. A separate family deletion form and document list were not verified. Do not sign in as someone else without authorization.",
          "url": "https://help.snapchat.com/hc/en-gb/articles/27504454933908"
        },
        "kind": "guide"
      },
      {
        "id": "download",
        "order": 2,
        "ko": {
          "title": "고인의 사진에 접근할 수 있나요?",
          "description": "고인의 계정 접근 제한을 확인해요.",
          "guidance": "공식 안내는 고인의 계정 접근 권한을 제공하지 않는다고 명시해요. 유족이 Memories를 별도로 내려받는 절차는 확인되지 않았어요.",
          "url": "https://help.snapchat.com/hc/en-gb/articles/27504454933908",
          "docs": []
        },
        "en": {
          "title": "Can I access their photos?",
          "description": "Review the account-access limitation.",
          "guidance": "Snapchat states it cannot grant access to the deceased account. A separate Memories export route for relatives was not verified.",
          "url": "https://help.snapchat.com/hc/en-gb/articles/27504454933908"
        },
        "kind": "guide"
      }
    ]
  },
  {
    "slug": "notion",
    "ko": "노션",
    "en": "Notion",
    "mark": "N",
    "cats": [
      "cloud",
      "other"
    ],
    "keywords": [
      "노션",
      "Notion",
      "워크스페이스",
      "노션 페이지",
      "문서",
      "Notion database"
    ],
    "records": [
      "문서, 메모, 데이터베이스",
      "Documents, notes, databases"
    ],
    "summary": [
      "콘텐츠 내보내기와 워크스페이스 정리",
      "Content export and workspace management"
    ],
    "policy": [
      "콘텐츠·휴면 계정 관리",
      "Content and dormant accounts"
    ],
    "desc": [
      "노션은 콘텐츠 내보내기 및 본인 계정 삭제를 지원합니다. 유족 전용 데이터 이전 또는 계정 삭제 절차는 확인되지 않았습니다. 무료 휴면 계정은 5년간 미사용 시 삭제될 수 있고 예외가 있습니다.",
      "Notion supports exporting content and deleting your own account. A dedicated family transfer or deletion process is not verified. Inactive free accounts may be deleted after five years, with exceptions."
    ],
    "services": [
      "Notion",
      "Workspace"
    ],
    "platform": "Notion",
    "status": [
      "unknown",
      "unknown",
      "unknown",
      "unknown",
      "unknown",
      "unknown"
    ],
    "support": [
      "확인 필요",
      "확인 필요",
      "확인 필요"
    ],
    "own": [
      "지원",
      "지원",
      "확인 필요"
    ],
    "docs": [],
    "available": [
      "본인 콘텐츠 내보내기",
      "워크스페이스 관리"
    ],
    "unavailable": [],
    "limits": [
      "유일한 관리자인 공유 워크스페이스도 계정 삭제 시 삭제될 수 있습니다.",
      "유족 전용 절차는 확인되지 않았습니다."
    ],
    "mine": [
      {
        "id": "download",
        "order": 1,
        "ko": {
          "title": "내 노션 문서를 보관하고 싶어요",
          "description": "필요한 페이지와 워크스페이스를 내보내요.",
          "guidance": "페이지 메뉴 또는 워크스페이스 설정의 내보내기를 이용하세요. HTML, Markdown, CSV 등 형식을 선택할 수 있어요. 다른 사용자의 비공개 페이지는 기본적으로 포함되지 않아요.",
          "url": "https://www.notion.com/ko/help/export-your-content",
          "docs": []
        },
        "en": {
          "title": "Export my Notion content",
          "description": "Back up pages and workspace content.",
          "guidance": "Use the page menu or workspace export settings. Choose HTML, Markdown, or CSV as applicable. Other users’ private pages are not included by default.",
          "url": "https://www.notion.com/help/export-your-content"
        },
        "kind": "guide"
      },
      {
        "id": "delete",
        "order": 2,
        "ko": {
          "title": "내 노션 계정을 삭제하고 싶어요",
          "description": "공유 워크스페이스에도 영향이 있는지 확인해요.",
          "guidance": "설정에서 내 이름 → 계정 삭제를 선택하세요. 본인이 유일한 관리자인 공유 워크스페이스도 삭제될 수 있으므로 필요한 자료와 관리자 권한을 먼저 정리하세요.",
          "url": "https://www.notion.com/ko/help/delete-your-account",
          "docs": []
        },
        "en": {
          "title": "Delete my Notion account",
          "description": "Check the impact on shared workspaces.",
          "guidance": "In Settings, select your name and Delete my account. Workspaces where you are the sole admin may also be deleted, so review ownership and back up content first.",
          "url": "https://www.notion.com/help/delete-your-account"
        },
        "kind": "guide"
      },
      {
        "id": "inactivity",
        "order": 3,
        "ko": {
          "title": "오래 사용하지 않으면 어떻게 되나요?",
          "description": "휴면 계정 삭제 조건을 확인해요.",
          "guidance": "5년간 활동이 없는 무료 계정은 삭제 대상이 될 수 있어요. 조직 관리 계정, 유료 워크스페이스와 연결된 계정, 다중 사용자 워크스페이스 소유자는 예외예요. 삭제 예정 안내 후 30일간 활동이 없으면 삭제돼요.",
          "url": "https://www.notion.com/ko/help/dormant-account-policy",
          "docs": []
        },
        "en": {
          "title": "Check the dormant account policy",
          "description": "Understand inactivity and exceptions.",
          "guidance": "Inactive free accounts may be deleted after five years. Organization-managed accounts, accounts associated with paid workspaces, and owners of multi-user workspaces are excluded. Notice is sent 30 days before deletion.",
          "url": "https://www.notion.com/help/dormant-account-policy"
        },
        "kind": "guide"
      }
    ],
    "deceased": [
      {
        "id": "delete",
        "order": 1,
        "ko": {
          "title": "고인의 노션 계정을 정리하고 싶어요",
          "description": "노션 지원팀에 가능한 방법을 문의해요.",
          "guidance": "유족 전용 삭제 절차와 제출 서류는 확인되지 않았어요. 노션 지원팀에 계정과 상황을 설명하고 가능한 조치를 문의하세요.",
          "url": "https://www.notion.com/ko/help",
          "docs": []
        },
        "en": {
          "title": "Ask about closing a deceased person’s account",
          "description": "Contact Notion support about available options.",
          "guidance": "A family-specific deletion process and required documents were not verified. Ask Notion support about possible next steps.",
          "url": "https://www.notion.com/help"
        },
        "kind": "inquiry"
      },
      {
        "id": "download",
        "order": 2,
        "ko": {
          "title": "고인의 노션 문서를 보존하고 싶어요",
          "description": "공유 권한과 지원 가능성을 확인해요.",
          "guidance": "본인에게 이미 부여된 공유 권한으로 접근 가능한 자료만 확인하세요. 유족이라는 이유만으로 비공개 페이지에 접근할 권한이 생기는 것은 아니며 별도 자료 제공 절차는 확인되지 않았어요.",
          "url": "https://www.notion.com/ko/help",
          "docs": []
        },
        "en": {
          "title": "Ask about preserving a deceased person’s documents",
          "description": "Review existing sharing permissions.",
          "guidance": "Check content already shared with your own account. Being a relative does not automatically grant access to private pages; a dedicated family export process was not verified.",
          "url": "https://www.notion.com/help"
        },
        "kind": "inquiry"
      }
    ]
  },
  {
    "slug": "dcinside",
    "ko": "디시인사이드",
    "en": "DC Inside",
    "mark": "DC",
    "cats": [
      "community"
    ],
    "keywords": [
      "디시인사이드",
      "디씨인사이드",
      "디시",
      "디씨",
      "DC Inside",
      "dcinside",
      "갤러리",
      "갤로그"
    ],
    "records": [
      "갤러리 글, 댓글, 갤로그",
      "Gallery posts, comments, Gallog profile"
    ],
    "summary": [
      "게시물 정리와 유족 접근배제 요청",
      "Post management and family access-blocking requests"
    ],
    "policy": [
      "자기게시물 접근배제",
      "Self-post access blocking"
    ],
    "desc": [
      "고정닉 탈퇴 후에도 공용 게시판 게시물은 남을 수 있습니다. 유족은 고인의 자기게시물 접근배제를 요청할 수 있으며, 비회원도 신고할 수 있습니다. 접근배제는 계정 삭제나 데이터 이전과 다릅니다.",
      "Public posts can remain after nickname account withdrawal. Relatives can request access blocking for the deceased person’s own posts; non-members can submit reports. This is not account deletion or data transfer."
    ],
    "services": [
      "갤러리",
      "갤로그"
    ],
    "platform": "DC Inside",
    "status": [
      "unknown",
      "unknown",
      "unknown",
      "unknown",
      "unknown",
      "unknown"
    ],
    "support": [
      "확인 필요",
      "확인 필요",
      "확인 필요"
    ],
    "own": [
      "지원",
      "지원하지 않음",
      "확인 필요"
    ],
    "docs": [
      "요청자 신분증 사본",
      "사망사실증명서",
      "가족관계증명서"
    ],
    "available": [
      "고인 자기게시물 접근배제 요청"
    ],
    "unavailable": [],
    "limits": [
      "공용 게시판 게시물은 고정닉 탈퇴로 자동 삭제되지 않습니다.",
      "유족 접근배제는 계정 전체 삭제 또는 데이터 상속이 아닙니다."
    ],
    "mine": [
      {
        "id": "posts",
        "order": 3,
        "ko": {
          "title": "내 게시물을 정리하고 싶어요",
          "description": "탈퇴 전에 남겨둘 기록과 삭제할 글을 확인해요.",
          "guidance": "공용 게시판 글은 고정닉 탈퇴나 자동 탈퇴로 사라지지 않아요. 삭제하고 싶은 게시물은 탈퇴 전에 직접 정리하세요. 자기게시물 접근배제 신고도 확인할 수 있어요.",
          "url": "https://nstatic.dcinside.com/dc/w/policy/policy_index.html",
          "docs": []
        },
        "en": {
          "title": "Manage my posts",
          "description": "Review and remove posts before withdrawal.",
          "guidance": "Public posts are not automatically removed when a nickname account is withdrawn. Manage posts before closing the account, or review the self-post access-blocking report option.",
          "url": "https://nstatic.dcinside.com/dc/w/policy/policy_index.html"
        },
        "kind": "guide"
      },
      {
        "id": "delete",
        "order": 2,
        "ko": {
          "title": "내 고정닉을 탈퇴하고 싶어요",
          "description": "탈퇴 전에 게시물을 먼저 확인해요.",
          "guidance": "로그인 후 고정닉 정보에서 탈퇴를 진행하세요. 11개월간 로그인 기록이 없는 고정닉은 자동 탈퇴되며 공용 게시판 게시물은 자동 삭제되지 않아요.",
          "url": "https://nstatic.dcinside.com/dc/w/policy/policy_index.html",
          "docs": []
        },
        "en": {
          "title": "Withdraw my nickname account",
          "description": "Check your public posts first.",
          "guidance": "Sign in and use the nickname account information settings to withdraw. An account with no login for 11 months is automatically withdrawn; public posts remain.",
          "url": "https://nstatic.dcinside.com/dc/w/policy/policy_index.html"
        },
        "kind": "guide"
      }
    ],
    "deceased": [
      {
        "id": "access-block",
        "order": 1,
        "ko": {
          "title": "고인이 작성한 게시물의 접근을 막고 싶어요",
          "description": "유족이 자기게시물 접근배제를 요청해요.",
          "guidance": "공식 신고게시판에서 자기게시물 접근배제를 선택하세요. 비회원도 신청할 수 있어요. 게시물 URL과 신고 사유를 준비하고 안내에 따라 제출하세요. 접근배제는 영구 삭제와 같지 않아요.",
          "url": "https://gall.dcinside.com/singo/?id=singo",
          "docs": [
            "요청자 신분증 사본(생년월일)",
            "사망사실증명서",
            "가족관계증명서"
          ]
        },
        "en": {
          "title": "Request access blocking for the deceased person’s posts",
          "description": "Submit a family self-post access-blocking request.",
          "guidance": "On the official reporting page, select self-post access blocking (자기게시물 접근배제). Non-members may submit requests. Prepare the post URL and reason, and follow the instructions. Access blocking is not necessarily permanent deletion.",
          "url": "https://gall.dcinside.com/singo/?id=singo"
        },
        "kind": "request"
      },
      {
        "id": "download",
        "order": 2,
        "ko": {
          "title": "고인의 글이나 계정 데이터를 받을 수 있나요?",
          "description": "공식 자료 제공 가능성을 확인해요.",
          "guidance": "유족에게 계정 데이터나 게시물 사본을 일괄 제공하는 전용 절차는 확인되지 않았어요. 접근배제 요청은 자료 제공과 별개예요.",
          "url": "https://nstatic.dcinside.com/dc/w/policy/privacy_index.html",
          "docs": []
        },
        "en": {
          "title": "Can I obtain the deceased person’s account data?",
          "description": "Review the limits of the published policy.",
          "guidance": "A dedicated bulk-export or account-data delivery process for relatives was not verified. Access-blocking requests are separate from data access.",
          "url": "https://nstatic.dcinside.com/dc/w/policy/privacy_index.html"
        },
        "kind": "guide"
      }
    ]
  }
];

export const addedPolicies: CompanyPolicy[] = entries.map(e => ({
  id: e.slug, slug: e.slug, company: e.en, platform: e.platform, category: e.cats.join(" · "),
  summary: e.summary[0], services: e.services, policyTitle: e.policy[0], policyDescription: e.desc[0],
  policyLink: e.deceased[0].ko.url, policyButton: "공식 안내 확인하기", philosophy: e.desc[0],
  preDeathPlanning: e.status[0] as CompanyPolicy["preDeathPlanning"],
  accountDeletion: e.status[1] as CompanyPolicy["accountDeletion"],
  memorialAccount: e.status[2] as CompanyPolicy["memorialAccount"],
  dataDownload: e.status[3] as CompanyPolicy["dataDownload"],
  familyAccess: e.status[4] as CompanyPolicy["familyAccess"],
  courtOrder: e.status[5] as CompanyPolicy["courtOrder"],
  requiredDocs: e.docs, available: e.available, unavailable: e.unavailable, limitations: e.limits,
  officialLinks: [...e.mine, ...e.deceased].map(a => ({label: a.ko.title, url: a.ko.url})),
  lastUpdated: "2026-12-30",
}));
function englishActions(e: typeof entries[number], group: "mine" | "deceased"): EnglishAction[] {
  return e[group].map(a => ({
    id: a.id, title: a.en.title, description: a.en.description, guidance: a.en.guidance,
    link: a.en.url, linkLabel: a.kind === "request" ? "Open official request page" : "View official guidance",
    ...(e.slug === "dcinside" && a.id === "access-block" ? { sections: [
      ["What to do", [a.en.guidance]], ["Documents to prepare", ["Copy of your ID (date of birth)", "Proof of death", "Family relationship certificate"]]
    ] as [string, string[]][] } : {}),
  }));
}
export const addedEnglish: Record<string, EnglishCompany> = Object.fromEntries(entries.map(e => [e.slug, {
  name: e.en, policyTitle: e.policy[1], description: e.desc[1], button: "View official instructions",
  policyLink: e.deceased[0].en.url, services: e.slug === "dcinside" ? ["Gallery", "Gallog"] : e.services,
  mine: englishActions(e, "mine"), deceased: englishActions(e, "deceased"),
}]));

export function getAddedSteps(slug: string): ApplicationStep[] | undefined {
  const entry = entries.find(e => e.slug === slug);
  if (!entry) return undefined;
  return (["mine", "deceased"] as const).flatMap(group => entry[group].map((action, index) => ({
    id: (group === "mine" ? 100 : 200) + index,
    company: entry.ko, journey: group === "mine" ? "pre_death" as const : "post_death" as const,
    link_type: action.kind, title: action.ko.title, description: action.ko.description,
    url: action.ko.url, required_documents: action.ko.docs.join(", ") || null,
    sort_order: action.order, notes: action.ko.guidance,
  })));
}

export const addedCatalog = entries.map(e => ({
  slug: e.slug, logo: "/logos/" + e.slug + (["microsoft", "tiktok", "dcinside"].includes(e.slug) ? ".png" : ".svg"), categories: e.cats,
  keywords: e.keywords, name: { ko: e.ko, en: e.en },
  records: { ko: e.records[0], en: e.records[1] },
  summary: { ko: e.summary[0], en: e.summary[1] },
  support: { delete: e.support[0], download: e.support[1], memorial: e.support[2] },
  ownSupport: { delete: e.own[0], download: e.own[1], memorial: e.own[2] },
}));

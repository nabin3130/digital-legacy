import styles from "./GoogleAccountFlow.module.css";

// Only explicitly procedural headings get ordered steps. Requirements, alternatives,
// limitations and eligibility stay as bullets. Only the specific explanatory FAQ is collapsed.
const orderedHeadings = new Set([
  "진행 방법", "진행 순서", "콘텐츠 백업 신청 방법", "계정을 탈퇴하려면",
  "How to set it up", "How to proceed", "How it works",
  "How to request content backup", "To delete your account",
]);
const optionalQuestions = new Set([
  "유산 관리자를 설정하지 않으면 어떻게 되나요?",
  "What happens if you do not set a Legacy Contact?",
]);

export default function GuideDetailSection({ heading, items }: { heading: string; items: readonly string[] }) {
  const List = orderedHeadings.has(heading) ? "ol" : "ul";
  const body = <List>{items.map((item, index) => <li key={index}>{item}</li>)}</List>;
  if (optionalQuestions.has(heading)) {
    return <details className={styles.optionalQuestion}><summary>{heading}</summary>{body}</details>;
  }
  return <section><h3>{heading}</h3>{body}</section>;
}

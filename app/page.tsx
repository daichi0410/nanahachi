// トップ（/）に新しいTOP（/lab/02 と同じ中身）を出す。共有用ZIPだけの変更。
// 元のトップは app/page.old-top.tsx.txt に残してある（戻すときは、このファイルと差し替える）。
import LabLayout from "./lab/layout";
import Lab02 from "./lab/02/page";

export default function HomePage() {
  return (
    <LabLayout>
      <Lab02 />
    </LabLayout>
  );
}

import { H2 } from "@/components/science/Figure";
import { answerBlock, type AnswerBlock } from "@/lib/evidence";

/** A question heading with its direct answer immediately below. */
export default function AnswerFirst({ blocks, id }: { blocks?: AnswerBlock[]; id: string }) {
  const { question, answer } = answerBlock(blocks, id);
  return (
    <>
      <H2 id={id}>{question}</H2>
      <div data-answer-first={id} className="mt-4 rounded-xl border border-note-line bg-note px-5 py-4">
        <p className="text-sm font-bold tracking-wide text-note-ink">Short answer</p>
        <p className="mt-1 text-body">{answer}</p>
      </div>
    </>
  );
}

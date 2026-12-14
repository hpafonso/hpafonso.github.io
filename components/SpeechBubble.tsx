type Props = {
  children: React.ReactNode;
  className?: string;
};

/** White pixel speech bubble used next to the mascot. */
export default function SpeechBubble({ children, className }: Props) {
  return (
    <div className={className ? `bubble ${className}` : "bubble"}>
      <p>{children}</p>
    </div>
  );
}

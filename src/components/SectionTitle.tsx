type SectionTitleProps = {
  children: React.ReactNode;
  action?: React.ReactNode;
};

export default function SectionTitle({ children, action }: SectionTitleProps) {
  return (
    <div className="section-heading">
      <h2>{children}</h2>
      {action}
    </div>
  );
}

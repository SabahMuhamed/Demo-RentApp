type Props = {
  title: string;
  value: string | number;
};

export default function SummaryCard({
  title,
  value,
}: Props) {
  return (
    <AppCard
      style={{
        flex: 1,
      }}
    >
      <AppText variant="title">
        {value}
      </AppText>

      <AppText>
        {title}
      </AppText>
    </AppCard>
  );
}
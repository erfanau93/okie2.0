export default function AdminSubPage({
    title,
    children,
}: {
    title: string;
    children?: React.ReactNode;
}) {
    return (
        <div className="bg-background border rounded-xl p-8 min-h-[400px] flex flex-col items-center justify-center text-center space-y-4">
            <h1 className="text-2xl font-bold">{title}</h1>
            <p className="text-muted-foreground">This feature is coming soon to the database.</p>
            {children}
        </div>
    );
}

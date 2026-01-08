interface PanelContainerProps {
    children: React.ReactNode;
    title: string;
}

export function PanelContainer({ children, title }: PanelContainerProps) {
    return (
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
            <h1 className="text-2xl font-semibold text-gray-900 pb-2 mb-8 border-b">{title}</h1>
            {children}
        </div>
    );
}

export function PanelCardsContainer({ children }: { children: React.ReactNode }) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {children}
        </div>
    );
}
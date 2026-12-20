import Panel from '../ui/Panel';

/** Shared frame for the login and signup pages */
export default function AuthCard({ title, subtitle, footer, children }) {
  return (
    <main className="mx-auto grid max-w-md px-5 pt-16">
      <Panel className="p-8">
        <h1 className="text-3xl font-bold">{title}</h1>
        <p className="mt-2 text-sm text-[#9a97b0]">{subtitle}</p>
        <div className="mt-7">{children}</div>
        {footer && <p className="mt-6 text-center text-sm text-[#9a97b0]">{footer}</p>}
      </Panel>
    </main>
  );
}

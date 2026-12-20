import Button from '../components/ui/Button';
import Panel from '../components/ui/Panel';

export default function NotFound() {
  return (
    <main className="mx-auto max-w-lg px-5 pt-20 text-center">
      <Panel className="p-10">
        <h1 className="text-3xl font-bold">Page not found</h1>
        <p className="mt-3 text-[#9a97b0]">That page doesn&apos;t exist.</p>
        <Button to="/" className="mt-8">
          Back to shop
        </Button>
      </Panel>
    </main>
  );
}

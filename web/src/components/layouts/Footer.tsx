export function Footer() {
  return (
    <footer className="w-full py-5 px-3 bg-base-300 shadow-sm border-t border-primary/10">
      <div className="text-center">
        <p className="text-sm">
          © {new Date().getFullYear()} Hireo. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

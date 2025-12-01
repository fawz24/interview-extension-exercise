interface DocumentValidation {
  id: string;
  name: string;
  status: 'passed' | 'failed' | 'pending';
  message: string;
  validatedAt: string | null;
}

interface DocumentValidationsProps {
  validations: DocumentValidation[];
}

export default function DocumentValidations({
  validations,
}: DocumentValidationsProps) {
  const passedCount = validations.filter((v) => v.status === 'passed').length;
  const failedCount = validations.filter((v) => v.status === 'failed').length;
  const pendingCount = validations.filter((v) => v.status === 'pending').length;

  return (
    <div className="mt-8 pt-6 border-t border-white/10">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-foreground">Validations</h3>
        <div className="flex items-center gap-3 text-xs">
          {passedCount > 0 && (
            <span className="text-success">{passedCount} passed</span>
          )}
          {failedCount > 0 && (
            <span className="text-error">{failedCount} failed</span>
          )}
          {pendingCount > 0 && (
            <span className="text-cyan">{pendingCount} pending</span>
          )}
        </div>
      </div>

      <ul className="space-y-2">
        {validations.map((validation) => (
          <li
            key={validation.id}
            className="flex items-start gap-3 p-3 bg-white/5 rounded-md"
          >
            <div className="mt-0.5">
              {validation.status === 'passed' && (
                <svg
                  className="w-4 h-4 text-success"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              )}
              {validation.status === 'failed' && (
                <svg
                  className="w-4 h-4 text-error"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              )}
              {validation.status === 'pending' && (
                <svg
                  className="w-4 h-4 text-cyan"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm text-foreground">{validation.name}</p>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full ${
                    validation.status === 'passed'
                      ? 'bg-success/20 text-success'
                      : validation.status === 'failed'
                      ? 'bg-error/20 text-error'
                      : 'bg-cyan/20 text-cyan'
                  }`}
                >
                  {validation.status}
                </span>
              </div>
              <p className="text-xs text-muted mt-1">{validation.message}</p>
              {validation.validatedAt && (
                <p className="text-xs text-muted/60 mt-1">
                  {new Date(validation.validatedAt).toLocaleString()}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

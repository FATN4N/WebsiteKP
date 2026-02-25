import UpdateProfileForm from "./updateProfileform";
import UpdatePasswordForm from "./updatePasswordform";
import DeleteAccountForm from "./deleteAccountform";

export default function Page() {
  return (
    <div className="pb-12">
      <div className="max-w-6xl mx-auto space-y-8 px-4 md:px-6">

        {/* === PAGE TITLE === */}
        <div>
          <h2 className="pt-6 text-3xl font-heading text-foreground">
            Your <span className="text-gold">Profile</span>
          </h2>
          <p className="mt-1 text-sm text-gold-muted">
            Manage your personal information for Dwarawati Homestay
          </p>
        </div>

        {/* === PROFILE INFO === */}
        <div className="p-6 sm:p-8 rounded-3xl border border-border bg-card">
          <div className="max-w-xl">
            <header className="mb-5">
              <h3 className="text-lg font-medium text-foreground">
                Profile Information
              </h3>
              <p className="mt-1 text-sm text-gold-muted">
                Update your profile details and email address.
              </p>
            </header>
            <UpdateProfileForm />
          </div>
        </div>

        {/* === PASSWORD === */}
        <div className="p-6 sm:p-8 rounded-3xl border border-border bg-card">
          <div className="max-w-xl">
            <header className="mb-5">
              <h3 className="text-lg font-medium text-foreground">
                Update Password
              </h3>
              <p className="mt-1 text-sm text-gold-muted">
                Keep your account secure by updating your password.
              </p>
            </header>
            <UpdatePasswordForm />
          </div>
        </div>

        {/* === DELETE ACCOUNT === */}
        <div className="p-6 sm:p-8 rounded-3xl border border-destructive/40 bg-card">
          <div className="max-w-xl">
            <header className="mb-5">
              <h3 className="text-lg font-medium text-destructive">
                Delete Account
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                This action is permanent. All your data will be removed from
                Dwarawati Homestay.
              </p>
            </header>
            <DeleteAccountForm />
          </div>
        </div>

      </div>
    </div>
  );
}

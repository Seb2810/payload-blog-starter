import DeleteAccountButton from "../delete/page";
import UpdateProfileForm from "../update/page";


export default function ProfilePage() {
  return (
    <div className="max-w-xl mx-auto py-10">
      <h1 className="text-2xl font-bold mb-6">Mon profil</h1>
      <UpdateProfileForm />
      <DeleteAccountButton />
    </div>
  )
}

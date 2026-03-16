import { prisma } from "@/app/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const attendees = await prisma.attendee.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <main className="min-h-screen w-full h-full bg-[#F1F6FB]">
      <div className="mx-auto max-w-5xl p-8 ">
        <h1 className="mb-2 text-3xl font-bold">Admin</h1>
        <p className="mb-8 text-gray-600">Geregistreerde deelnemers</p>

        <div className="overflow-x-auto rounded">
          <table className="min-w-full border-collapse text-left text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3">Naam</th>
                <th className="p-3">E-mail</th>
                <th className="p-3">Bedrijf</th>
                <th className="p-3">Rol</th>
                <th className="p-3">Dieet voorkeuren</th>
                <th className="p-3">Aangemeld op</th>
              </tr>
            </thead>

            <tbody>
              {attendees.map((attendee) => (
                <tr key={attendee.id} className="border-t">
                  <td className="p-3">{attendee.name}</td>
                  <td className="p-3">{attendee.email}</td>
                  <td className="p-3">{attendee.company || "-"}</td>
                  <td className="p-3">{attendee.role || "-"}</td>
                  <td className="p-3">{attendee.dietaryPreferences || "-"}</td>
                  <td className="p-3">
                    {new Date(attendee.createdAt).toLocaleString("nl-NL", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}

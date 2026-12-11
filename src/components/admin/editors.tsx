import type { Campaign, CampaignImage, Event, Program, ProgramImage, Story, TeamMember } from "@prisma/client";
import { Editor } from "@/components/admin/editor";
import { ImageField } from "@/components/admin/image-field";
import { ProgramPhotos } from "@/components/admin/program-photos";
import { AreaField, Check, PublishSelect, TextField } from "@/components/admin/ui";
import { pesewasToCedisInput, toAccraInput } from "@/lib/format";
import { saveCampaign, saveEvent, saveProgram, saveStory, saveTeam } from "@/server/actions/content";

export function ProgramEditor({ item }: { item?: (Program & { images?: ProgramImage[] }) | null }) {
  return (
    <Editor action={saveProgram}>
      <input type="hidden" name="id" value={item?.id ?? ""} />
      <TextField label="Title" name="title" defaultValue={item?.title} required />
      <TextField label="Link name" name="slug" defaultValue={item?.slug} placeholder="Filled from the title if you leave it blank" />
      <TextField label="Summary" name="summary" defaultValue={item?.summary} required />
      <AreaField label="Body" name="body" defaultValue={item?.body} rows={8} />
      <ImageField name="image" label="Main photo" defaultValue={item?.image ?? ""} />
      <ProgramPhotos initial={(item?.images ?? []).map((photo) => ({ url: photo.image, caption: photo.caption }))} />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="Location" name="location" defaultValue={item?.location} />
        <TextField label="Category" name="category" defaultValue={item?.category ?? "Youth"} />
        <PublishSelect defaultValue={item?.status ?? "PUBLISHED"} />
        <TextField label="Sort order" name="sortOrder" type="number" defaultValue={item?.sortOrder ?? 0} />
      </div>
      <Check label="Feature on the home page" name="featured" defaultChecked={item?.featured} />
    </Editor>
  );
}

export function StoryEditor({ item }: { item?: Story | null }) {
  return (
    <Editor action={saveStory}>
      <input type="hidden" name="id" value={item?.id ?? ""} />
      <TextField label="Title" name="title" defaultValue={item?.title} required />
      <TextField label="Link name" name="slug" defaultValue={item?.slug} />
      <TextField label="Excerpt" name="excerpt" defaultValue={item?.excerpt} required />
      <AreaField label="Body" name="body" defaultValue={item?.body} rows={8} />
      <ImageField name="image" defaultValue={item?.image ?? ""} />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="Author" name="author" defaultValue={item?.author} />
        <TextField label="Category" name="category" defaultValue={item?.category} />
        <TextField label="Publish time" name="publishedAt" type="datetime-local" defaultValue={item ? toAccraInput(item.publishedAt) : ""} />
        <PublishSelect defaultValue={item?.status ?? "PUBLISHED"} />
      </div>
      <Check label="Feature this story" name="featured" defaultChecked={item?.featured} />
    </Editor>
  );
}

export function EventEditor({ item }: { item?: Event | null }) {
  return (
    <Editor action={saveEvent}>
      <input type="hidden" name="id" value={item?.id ?? ""} />
      <TextField label="Title" name="title" defaultValue={item?.title} required />
      <TextField label="Link name" name="slug" defaultValue={item?.slug} />
      <TextField label="Summary" name="summary" defaultValue={item?.summary} required />
      <AreaField label="Body" name="body" defaultValue={item?.body} rows={6} />
      <ImageField name="image" defaultValue={item?.image ?? ""} />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="Location" name="location" defaultValue={item?.location} />
        <TextField label="Starts" name="startsAt" type="datetime-local" defaultValue={item ? toAccraInput(item.startsAt) : ""} required />
        <TextField label="Ends" name="endsAt" type="datetime-local" defaultValue={item?.endsAt ? toAccraInput(item.endsAt) : ""} />
        <PublishSelect defaultValue={item?.status ?? "PUBLISHED"} />
      </div>
    </Editor>
  );
}

export function CampaignEditor({ item }: { item?: (Campaign & { images?: CampaignImage[] }) | null }) {
  return (
    <Editor action={saveCampaign}>
      <input type="hidden" name="id" value={item?.id ?? ""} />
      <TextField label="Title" name="title" defaultValue={item?.title} required />
      <TextField label="Link name" name="slug" defaultValue={item?.slug} />
      <TextField label="Summary" name="summary" defaultValue={item?.summary} required />
      <AreaField label="Body" name="body" defaultValue={item?.body} rows={6} />
      <ImageField name="image" label="Main photo" defaultValue={item?.image ?? ""} />
      <ProgramPhotos initial={(item?.images ?? []).map((photo) => ({ url: photo.image, caption: photo.caption }))} />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="Goal (GHS)" name="goalCedis" defaultValue={item ? pesewasToCedisInput(item.goalAmount) : ""} required />
        <TextField label="Closes" name="endsAt" type="datetime-local" defaultValue={item?.endsAt ? toAccraInput(item.endsAt) : ""} />
        <PublishSelect defaultValue={item?.status ?? "PUBLISHED"} />
      </div>
    </Editor>
  );
}

export function TeamEditor({ item }: { item?: TeamMember | null }) {
  return (
    <Editor action={saveTeam}>
      <input type="hidden" name="id" value={item?.id ?? ""} />
      <TextField label="Name" name="name" defaultValue={item?.name} required />
      <TextField label="Role" name="role" defaultValue={item?.role} required />
      <AreaField label="Bio" name="bio" defaultValue={item?.bio} rows={4} />
      <ImageField name="image" label="Photo" defaultValue={item?.image ?? ""} />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="Email" name="email" type="email" defaultValue={item?.email} />
        <TextField label="Sort order" name="sortOrder" type="number" defaultValue={item?.sortOrder ?? 0} />
      </div>
      <Check label="Board member" name="board" defaultChecked={item?.board} />
    </Editor>
  );
}

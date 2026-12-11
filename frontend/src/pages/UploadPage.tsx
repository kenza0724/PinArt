import { createArtwork } from "@/api/artworks";
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { ImagePlus } from "lucide-react"
import { useState, type ChangeEvent, type FormEvent } from "react"
import { useNavigate } from "react-router";

const MAX_IMAGE_SIZE = 10 * 1024 * 1024;

const allowedImageTypes = [
  "image/png",
  "image/jpeg",
  "image/webp",
];

function UploadPage() {
    const navigate = useNavigate()
    const queryClient = useQueryClient();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [imageFile, setImageFile] = useState<File | null>(null)
    const [previewUrl, setPreviewUrl] = useState<string | null>(null)
    const [fileName, setFileName] = useState('')
    const [formError, setFormError] = useState<string | null>(null);

    const uploadMutation = useMutation({
        mutationFn: createArtwork,
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ["artworks"],
            });

            navigate("/explore");
        }
    })

    function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
        const file = event.target.files?.[0]

        if (!file) {
            return
        }

        if (!allowedImageTypes.includes(file.type)) {
            setFormError(
                "Only JPEG, PNG, and WEBP images are supported.",
            );
            return;
        }

        if (file.size > MAX_IMAGE_SIZE) {
            setFormError("The image must be smaller than 10 MB.");
            return;
        }

        setFormError(null);
        setImageFile(file);
        setFileName(file.name);

        const reader = new FileReader()

        reader.addEventListener('load', () => {
            setPreviewUrl(reader.result as string)
        })
        reader.readAsDataURL(file)
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        setFormError(null);

        if (!imageFile) {
            setFormError("Please select an image.");
            return;
        }

        if (!title.trim()) {
            setFormError("Please enter a title.");
            return;
        }

        try {
            await uploadMutation.mutateAsync({
                title: title.trim(),
                description: description.trim(),
                image: imageFile,
            });
        } catch {
            setFormError(
                "Unable to upload artwork. Please try again."
            )
        }
    }



    return (
        <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
            <h1 className="text-3xl font-bold tracking-tight">Upload artwork</h1>
            <p className="mt-2 text-muted-foreground">
                Share a new piece with the PinArt community.
            </p>
            <form className="mt-8 grid gap-6" onSubmit={handleSubmit}>
                <div className="grid gap-2">
                    <Label htmlFor="artwork-image">Artwork image</Label>
                    <label
                        htmlFor="artwork-image"
                        className="flex min-h-64 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed bg-muted/40 p-6 text-center transition-colors hover:bg-muted"
                    >
                        {previewUrl ? (
                            <img src={previewUrl} alt="Preview of the selected artwork" className="max-h-80 max-w-full rounded-lg object-contain" />
                        ) : (
                            <>
                                <ImagePlus className="size-10 text-muted-foreground" aria-hidden="true" />
                                <span className="mt-3 font-medium">Choose an image</span>
                                <span className="mt-1 text-sm text-muted-foreground">
                                    PNG, JPG, or WEBP up to 10 MB
                                </span>
                            </>
                        )}

                    </label>

                    <Input
                    id="artwork-image"
                    className="sr-only"
                    type="file"
                    accept="image/png,image/jpg,image/webp"
                    onChange={handleImageChange}
                    />

                    {fileName && (
                        <p className="text-sm text-muted-foreground">Selected: {fileName}</p>
                    )}
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="artwork-title">Title</Label>
                    <Input
                    id="artwork-title"
                    name="title"
                    onChange={(event) => setTitle(event.target.value)}
                    placeholder="Give your artwork a title"
                    required
                    />
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="artwork-description">Description</Label>
                    <Textarea
                        id="artwork-description"
                        name="description"
                        onChange={(event) =>
                            setDescription(event.target.value)
                            }
                        placeholder="Tell viewers a little about this piece"
                        rows={5}
                    />
                </div>

                {formError && (
                    <p
                        className="text-sm text-destructive"
                        role="alert"
                    >
                        {formError}
                    </p>
                )}

           <Button
                type="submit"
                disabled={uploadMutation.isPending}
                >
                {uploadMutation.isPending
                    ? "Uploading..."
                    : "Upload artwork"}
            </Button>
            </form>
        </main>
    )
}

export default UploadPage;
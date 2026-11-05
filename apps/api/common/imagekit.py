from imagekitio import ImageKit
from django.conf import settings

imagekit = ImageKit(
    private_key=settings.IMAGEKIT_PRIVATE_KEY,
    public_key=settings.IMAGEKIT_PUBLIC_KEY,
    url_endpoint=settings.IMAGEKIT_URL_ENDPOINT
)


def upload_image(file_name, folder, file_data):
    imagekit_rep = imagekit.upload_file(
        file=file_data,  # required
        file_name=file_name,  # required
        options={
            "folder": f"/{folder}/",
            "tags": ["sample-tag"],
            "is_private_file": False,
            "use_unique_file_name": False,
            "response_fields": ["is_private_file", "tags"],
        }
    )
    if imagekit_rep.get('response'):
        response_data = imagekit_rep.get('response')
        return response_data.get('fileId'), response_data.get('url')
    else:
        return imagekit_rep.get('error')
    pass

def delete_file(file_id):
    if file_id is None:
        return
    return imagekit.delete_file(file_id)

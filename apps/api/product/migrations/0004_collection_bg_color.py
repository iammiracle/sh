from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('product', '0003_alter_collection_imagekit_fileid'),
    ]

    operations = [
        migrations.AddField(
            model_name='collection',
            name='bg_color',
            field=models.CharField(blank=True, max_length=128),
        ),
    ]

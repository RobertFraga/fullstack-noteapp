from rest_framework import serializers
from note.models import Note


class NoteSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)
    
    class Meta:
        model = Note
        fields = "__all__"
        read_only_fields = ['user']
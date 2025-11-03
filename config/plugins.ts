export default ({env}) => ({
  // S3 upload provider you already set
  upload: {
    config: {
      provider: 'aws-s3',
      providerOptions: {
        baseUrl: env('S3_BASE_URL', undefined),
        s3Options: {
          accessKeyId: env('AWS_ACCESS_KEY_ID'),
          secretAccessKey: env('AWS_ACCESS_SECRET'),
          region: env('AWS_REGION'),
          endpoint: env('S3_ENDPOINT', undefined),
          forcePathStyle: env.bool('S3_FORCE_PATH_STYLE', false),
          params: {
            Bucket: env('AWS_S3_BUCKET'),
          },
        },
      },
      actionOptions: { upload: {}, uploadStream: {}, delete: {} },
    },
  },

  // TinyMCE
  tinymce: {
    enabled: true,
    config: {
      editor: {
        // 'html' is common for e-commerce content
        outputFormat: 'html',

        // If you want self-hosted TinyMCE, set this and skip the API key:
        // tinymceSrc: '/tinymce/tinymce.min.js',

        editorConfig: {
          height: 500,
          menubar: false,
          plugins:
            'advlist autolink lists link image charmap preview anchor ' +
            'searchreplace visualblocks code fullscreen table emoticons nonbreaking ' +
            'insertdatetime media table help wordcount',
          toolbar:
            'undo redo | styles | bold italic forecolor backcolor | ' +
            'alignleft aligncenter alignright alignjustify | ' +
            'media table emoticons visualblocks code | ' +
            'bullist numlist outdent indent | removeformat | help',
        },
      },
    },
  }
});

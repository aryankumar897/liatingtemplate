
const ProfilePage = () => {
  

  return (
    <AuthContainer>



      <FormSection>
        <FormContainer>
          <ImageUploader
            imagePreview={imagePreview  ||session?.user?.image}
            uploadError={uploadError}
            isUploading={isUploading}
            fileInputRef={fileInputRef}
            triggerFileInput={triggerFileInput}
            onImageChange={onImageChange}
          />

          <TextField
            fullWidth
            label="Full Name"
            name="name"
            variant="outlined"
            margin="normal"
            value={formData.name}
            onChange={handleChange}
            required
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Person color="action" />
                </InputAdornment>
              ),
            }}
          />

          <TextField
            fullWidth
            label="Email Address"
            name="email"
            variant="outlined"
            margin="normal"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Email color="action" />
                </InputAdornment>
              ),
            }}
          />

          {/* Submit Button */}
          <Button
            onClick={handleSubmit}
            fullWidth
            variant="contained"
            color="primary"
            size="large"
            type="submit"
            disabled={isSubmitting || isUploading}
            sx={{
              mt: 3,
              mb: 2,
              py: 1.5,
              color: "white",
              backgroundColor: "red",
              "&:hover": {
                backgroundColor: "red",
              },
            }}
          >
            {isSubmitting ? (
              <CircularProgress size={24} color="inherit" />
            ) : (
              "Update Profile"
            )}
          </Button>

          {submitError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {submitError}
            </Alert>
          )}
          {submitSuccess && (
            <Alert severity="success" sx={{ mb: 2 }}>
              {submitSuccess}
            </Alert>
          )}
        </FormContainer>
      </FormSection>
    </AuthContainer>
  );
};

export default ProfilePage;

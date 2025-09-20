    <script type="text/javascript" src="js/jquery.min.js"></script>
    <script type="text/javascript" src="js/bootstrap.js"></script>
    <script type="text/javascript" src="js/script.js"></script>

    <!-- create_project -->
    <div class="modal fade common_modal" id="createProject" data-bs-backdrop="static" data-bs-keyboard="false"
        tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <h1 class="modal-title fs-5" id="staticBackdropLabel">Create Project</h1>
                    <img src="img/close.svg" data-bs-dismiss="modal" aria-label="Close" class="modal_close" />
                </div>
                <div class="modal-body">
                    <form>
                        <div class="form_box">
                            <label>Project Title</label>
                            <input type="text" placeholder="Enter Project Title" class="input_box" />
                        </div>
                        <div class="form_box">
                            <label>File Upload</label>
                            <input type="file" placeholder="Enter Project Title" class="input_box" />
                        </div>
                        <div class="form_box">
                            <button class="create_project_btn">Create Project</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
    <!-- create_project -->

    <!-- information -->
    <div class="modal fade common_modal information_modal" id="information" data-bs-backdrop="static"
        data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <h1 class="modal-title fs-5" id="staticBackdropLabel">Project Information</h1>
                    <img src="img/close.svg" data-bs-dismiss="modal" aria-label="Close" class="modal_close" />
                </div>
                <div class="modal-body p-0">
                    <div class="information_content">
                        <div class="information_box">
                            <h3>Project Number</h3>
                            <h3>CAV070</h3>
                        </div>
                        <div class="information_box">
                            <h3>Project Name</h3>
                            <h3>CAVA #010564</h3>
                        </div>
                        <div class="information_box">
                            <h3>Project Location</h3>
                            <h3>233 S WACKER DRIVE CHICAGO, IL 60606</h3>
                        </div>
                        <div class="information_box">
                            <h3>Project Total Area</h3>
                            <h3>3105</h3>
                        </div>
                        <div class="information_box">
                            <h3>Project Disturbed Area</h3>
                            <h3>0</h3>
                        </div>
                        <div class="information_box">
                            <h3>Project Building Footprint</h3>
                            <h3>0</h3>
                        </div>
                        <div class="information_box">
                            <h3>Project Date of Plans </h3>
                            <h3>2025-01-15</h3>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- information -->
</body>

</html>
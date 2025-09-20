<?php include './include/header-css.php';?>
<div class="main_wrapper">
    <?php include './include/sidebar.php';?>
    <div class="inner_wrapper">
        <div class="index_header">
            <?php include './include/header.php';?>
        </div>
        <div class="inner_content">
            <div class="inner_body_section">
                <div class="home_body_content">
                    <div class="full_logo">
                        <h3 class="typewriter">Project<span class="dots"></span>Intelligence<span class="dots"></span>Partner</h3>
                    </div>
                    <p>Choose a project from the <span class="span_list">list</span> to start chatting, or create something new to continue your journey.</p>
                    <div class="project_list">
                        <a href="list.php">Div 01 - General Requirements</a>
                        <a href="list.php">Div 02 - Existing Conditions</a>
                        <a href="list.php">Div 03 - Concrete</a>
                        <a href="list.php">Div 04 - Masonry</a>
                        <a href="list.php">Cava Streeter Ville</a>
                        <a href="list.php">Div 05 - Metals</a>
                    </div>
                    <div class="create_project_btn">
                        <a href="#" data-bs-toggle="modal" data-bs-target="#createProject">New Project</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<?php include './include/footer-script.php';?>

require 'xcodeproj'
require 'fileutils'
root = File.expand_path('..', __dir__)
project_path = File.join(root, 'ios/App/App.xcodeproj')
manifest = File.join(root, 'ios/App/App/PrivacyInfo.xcprivacy')
project = Xcodeproj::Project.open(project_path)
target = project.targets.find { |t| t.name == 'App' }
abort 'App target missing' unless target
group = project.main_group.find_subpath('App', false)
abort 'App group missing' unless group && File.expand_path(group.real_path.to_s) == File.dirname(manifest)
FileUtils.cp(File.join(root, 'PrivacyInfo.xcprivacy'), manifest)
ref = group.files.find { |f| f.path == 'PrivacyInfo.xcprivacy' } || group.new_file('PrivacyInfo.xcprivacy')
phase = target.resources_build_phase
phase.add_file_reference(ref, true) unless phase.files_references.include?(ref)
project.save
abort 'Privacy manifest not registered' unless Xcodeproj::Project.open(project_path).targets.find { |t| t.name == 'App' }.resources_build_phase.files_references.any? { |f| f.path == 'PrivacyInfo.xcprivacy' }

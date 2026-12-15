const path = require('path');
const { expect } = require('chai');
const modulePaths = require('../../webpack/module-paths');

describe('module-paths (unstubbed)', function () {
  describe('locateStripesModule', function () {
    it('resolves a package from the given context', function () {
      const found = modulePaths.locateStripesModule(process.cwd(), 'chai', 'package.json');
      expect(found).to.equal(require.resolve('chai/package.json'));
    });

    it('returns false when the package cannot be resolved', function () {
      expect(modulePaths.locateStripesModule(process.cwd(), 'no-such-package-xyz', 'package.json')).to.equal(false);
    });
  });

  describe('locatePackageJsonPath', function () {
    it('finds package.json for an installed package', function () {
      const found = modulePaths.locatePackageJsonPath('chai');
      expect(found).to.equal(require.resolve('chai/package.json'));
    });

    it('falls back to the cwd package.json when the name matches', function () {
      const found = modulePaths.locatePackageJsonPath('@folio/stripes-webpack');
      expect(found).to.equal(path.join(process.cwd(), 'package.json'));
    });
  });

  describe('getModulesPaths', function () {
    it('returns directories for resolvable modules and skips the rest', function () {
      const found = modulePaths.getModulesPaths({ chai: {}, 'no-such-package-xyz': {} });
      expect(found).to.deep.equal([path.dirname(require.resolve('chai/package.json'))]);
    });
  });
});

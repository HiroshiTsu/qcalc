# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,695、ページの関数の一番上の関数 1,604、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22851 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30679 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29708 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24238 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5144 | 253 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22595 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25674 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27564 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34188 | 205 | settings | 0520-settings.js |
| openPlot | 13486 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16404 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24890 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21681 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32437 | 193 | tools | 0480-tools-1.js |
| openWhole | 8919 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18999 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31417 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20674 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19765 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16627 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21473 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29308 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11233 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25990 | 147 | user definitions | 0380-user-definitions.js |
| PHYS | 32191 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17190 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16149 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15902 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14188 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21147 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11395 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1685 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2676 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27798 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1559 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10655 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1692 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2182 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2417 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26164 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8049 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2641 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26292 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29581 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1689 | 46 | 2 | keepLine, releaseKept |
| histSel | 1667 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1694 | 7 | 2 | liveCell, liveCellOff |
| page | 1976 | 7 | 2 | setPage, settingsChanged |
| sugData | 12309 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36323 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1667 | 4 | 2 | closeNews, showNews |
| memory | 1669 | 4 | 2 | memAdd, memOp |
| fromBand | 1695 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 537 | 3 | 2 | ansAgain, ansBack |
| committing | 5121 | 3 | 2 | commit, commitWork |
| stopping | 5121 | 3 | 2 | commit, commitWork |
| skinTip | 36388 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1667 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1694 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1765 | 2 | 2 | autoFold, foldKeys |
| refitT | 755 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 836 | 1 | 2 | openSettings, saveSettings |
| livePending | 1693 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5121 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11768 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12309 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35009 | 1 | 2 | clearHistImport, importHistory |
| S | 804 | 80 | 1 | openSettings |
| NF | 875 | 45 | 1 | applyNumFmt |
| commaMode | 875 | 35 | 1 | applyNumFmt |
| engineReady | 3236 | 11 | 1 | startEngine |
| ansNos | 1576 | 8 | 1 | setAnsNos |
| PRO | 1126 | 6 | 1 | proChanged |
| keysFolded | 2226 | 6 | 1 | foldKeys |
| dualKeys | 2182 | 5 | 1 | applyDualKeys |
| histTouching | 1708 | 4 | 1 | histTouchEnd |
| rpnKeys | 2135 | 4 | 1 | buildKeypad |
| digitsSeen | 27008 | 4 | 1 | digitsMark |
| histReveal | 1698 | 3 | 1 | revealHistLine |
| pinch | 1825 | 3 | 1 | bindPinch |
| engineName | 34522 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 547 | 2 | 1 | setAnsFromPage |
| liveRes | 1693 | 2 | 1 | showPreview |
| progEl | 2354 | 2 | 1 | progBand |
| previewTimer | 3236 | 2 | 1 | exprChanged |
| busyTimer | 5121 | 2 | 1 | commitWork |
| flashTimer | 5418 | 2 | 1 | flashRecorded |
| heldTimer | 362 | 1 | 1 | heldNote |
| fitScales | 755 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 332 | 1 | — | 0020-helpers.js |
| trf | 335 | 1 | — | 0020-helpers.js |
| debounce | 340 | 1 | — | 0020-helpers.js |
| vibrate | 341 | 1 | — | 0020-helpers.js |
| own | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 363 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 368 | 4 | — | 0020-helpers.js |
| copyText | 374 | 4 | — | 0020-helpers.js |
| openUrl | 378 | 4 | — | 0020-helpers.js |
| manualLang | 392 | 1 | — | 0020-helpers.js |
| manualUrl | 393 | 1 | — | 0020-helpers.js |
| manualPdf | 394 | 1 | — | 0020-helpers.js |
| loadManual | 395 | 11 | — | 0020-helpers.js |
| openManualWeb | 407 | 4 | — | 0020-helpers.js |
| openManual | 412 | 13 | — | 0020-helpers.js |
| renderManual | 425 | 32 | — | 0020-helpers.js |
| manualGo | 457 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 553 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 733 | 1 | — | 0040-settings.js |
| clampText | 734 | 1 | — | 0040-settings.js |
| textFactor | 735 | 1 | — | 0040-settings.js |
| textScale | 736 | 1 | — | 0040-settings.js |
| histScale | 737 | 1 | — | 0040-settings.js |
| wrapMode | 745 | 1 | — | 0040-settings.js |
| wrapChars | 746 | 1 | — | 0040-settings.js |
| applyWrap | 747 | 5 | — | 0040-settings.js |
| applyTextSize | 756 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 772 | 5 | refitT | 0040-settings.js |
| setTextFactor | 779 | 8 | — | 0040-settings.js |
| saveSettings | 837 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 857 | 4 | — | 0050-number-format.js |
| localeFormat | 864 | 11 | — | 0050-number-format.js |
| groupLike | 882 | 14 | — | 0050-number-format.js |
| applyNumFmt | 897 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 929 | 14 | — | 0050-number-format.js |
| isDigit | 943 | 1 | — | 0050-number-format.js |
| ungroupDots | 949 | 5 | — | 0050-number-format.js |
| toInternal | 954 | 10 | — | 0050-number-format.js |
| basedPoint | 965 | 1 | — | 0050-number-format.js |
| toDisplay | 967 | 8 | — | 0050-number-format.js |
| mathSource | 992 | 13 | — | 0050-number-format.js |
| commaMath | 1006 | 17 | — | 0050-number-format.js |
| decSign | 1024 | 1 | — | 0050-number-format.js |
| digitSpaces | 1036 | 22 | — | 0050-number-format.js |
| groupedRun | 1061 | 11 | — | 0050-number-format.js |
| barsProblem | 1075 | 5 | — | 0050-number-format.js |
| formatProblem | 1081 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1127 | 8 | — | 0060-pro.js |
| proOffered | 1135 | 1 | — | 0060-pro.js |
| hasPro | 1136 | 1 | — | 0060-pro.js |
| proGate | 1207 | 6 | — | 0060-pro.js |
| maxPrecision | 1213 | 1 | — | 0060-pro.js |
| try3dLeft | 1223 | 4 | — | 0060-pro.js |
| can3d | 1227 | 1 | — | 0060-pro.js |
| may3d | 1229 | 1 | — | 0060-pro.js |
| open3dOk | 1231 | 6 | — | 0060-pro.js |
| startTry3d | 1237 | 6 | — | 0060-pro.js |
| endTry3d | 1244 | 7 | — | 0060-pro.js |
| showTry3d | 1251 | 1 | — | 0060-pro.js |
| trycadLeft | 1256 | 1 | — | 0060-pro.js |
| trycadMark | 1260 | 1 | — | 0060-pro.js |
| trycadWasOn | 1261 | 1 | — | 0060-pro.js |
| cadOk | 1262 | 12 | — | 0060-pro.js |
| endTrycad | 1274 | 6 | — | 0060-pro.js |
| left3d | 1282 | 6 | — | 0060-pro.js |
| reviewApi | 1312 | 4 | — | 0060-pro.js |
| reviewRec | 1316 | 1 | — | 0060-pro.js |
| installTime | 1324 | 6 | — | 0060-pro.js |
| reviewWhy | 1331 | 22 | — | 0060-pro.js |
| reviewMoment | 1354 | 6 | — | 0060-pro.js |
| askReview | 1360 | 6 | — | 0060-pro.js |
| reviewNote | 1366 | 1 | — | 0060-pro.js |
| noteUse | 1372 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1377 | 9 | — | 0060-pro.js |
| reviewDone | 1387 | 7 | — | 0060-pro.js |
| decimalsOnly | 1401 | 1 | — | 0060-pro.js |
| optsFor | 1402 | 4 | — | 0060-pro.js |
| addNotes | 1409 | 4 | — | 0060-pro.js |
| exactBeside | 1416 | 4 | — | 0060-pro.js |
| plainerForms | 1420 | 16 | — | 0060-pro.js |
| engineOpts | 1436 | 7 | — | 0060-pro.js |
| timeLimit | 1466 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1484 | 14 | — | 0070-history.js |
| histLineCheck | 1524 | 16 | — | 0070-history.js |
| validAnsNo | 1540 | 1 | — | 0070-history.js |
| histNoOf | 1558 | 1 | — | 0070-history.js |
| numberLines | 1561 | 6 | histNo | 0070-history.js |
| ansSkip | 1575 | 1 | — | 0070-history.js |
| setAnsNos | 1584 | 4 | ansNos | 0070-history.js |
| ansOf | 1590 | 13 | — | 0070-history.js |
| ansFollowHistory | 1605 | 12 | — | 0070-history.js |
| ansNowIndex | 1618 | 6 | — | 0070-history.js |
| toAsk | 1639 | 1 | — | 0070-history.js |
| askUses | 1640 | 16 | — | 0070-history.js |
| saveHistoryNow | 1657 | 1 | — | 0070-history.js |
| trimHistory | 1660 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1719 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1725 | 1 | — | 0080-elements-1.js |
| histUser | 1726 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1727 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1753 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1768 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1779 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1801 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1807 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1826 | 1 | — | 0080-elements-1.js |
| pinchApply | 1829 | 9 | — | 0080-elements-1.js |
| freezeLong | 1842 | 9 | — | 0080-elements-1.js |
| thawLong | 1851 | 1 | — | 0080-elements-1.js |
| bindPinch | 1852 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1962 | 1 | — | 0080-elements-1.js |
| makeKey | 2001 | 44 | — | 0080-elements-1.js |
| bindPress | 2048 | 26 | — | 0080-elements-1.js |
| openVarPop | 2077 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2091 | 1 | — | 0080-elements-1.js |
| symPage | 2095 | 23 | — | 0080-elements-1.js |
| symFields | 2119 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2136 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2184 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2207 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2208 | 12 | — | 0080-elements-1.js |
| foldKeys | 2227 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2243 | 35 | — | 0080-elements-1.js |
| setPage | 2278 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2291 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2304 | 9 | — | 0080-elements-1.js |
| progOn | 2324 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2325 | 4 | — | 0080-elements-1.js |
| progType | 2330 | 7 | — | 0080-elements-1.js |
| progInt | 2338 | 5 | — | 0080-elements-1.js |
| progParts | 2343 | 11 | — | 0080-elements-1.js |
| progBand | 2355 | 10 | progEl | 0080-elements-1.js |
| progSave | 2365 | 1 | — | 0080-elements-1.js |
| rpnClean | 2381 | 9 | — | 0080-elements-1.js |
| rpnItem | 2391 | 8 | — | 0080-elements-1.js |
| rpnLine | 2400 | 1 | — | 0080-elements-1.js |
| rpnFill | 2402 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2409 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2416 | 1 | — | 0080-elements-1.js |
| rpnSave | 2418 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2419 | 1 | — | 0080-elements-1.js |
| rpnKey | 2423 | 7 | — | 0080-elements-1.js |
| rpnArg | 2433 | 14 | — | 0080-elements-1.js |
| rpnWork | 2450 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2460 | 1 | — | 0080-elements-1.js |
| rpnTake | 2461 | 15 | — | 0080-elements-1.js |
| rpnOp | 2476 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2501 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2512 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2523 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2529 | 7 | — | 0080-elements-1.js |
| rpnShown | 2540 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2553 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2584 | 6 | — | 0080-elements-1.js |
| progRefresh | 2591 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2596 | 37 | — | 0080-elements-1.js |
| offerUndo | 2642 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2647 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2665 | 8 | — | 0080-elements-1.js |
| tgt | 2677 | 1 | — | 0080-elements-1.js |
| targetChanged | 2678 | 1 | — | 0080-elements-1.js |
| boxSelected | 2680 | 1 | — | 0080-elements-1.js |
| insert | 2681 | 32 | — | 0080-elements-1.js |
| naturalKey | 2718 | 17 | — | 0080-elements-1.js |
| naturalMove | 2737 | 11 | — | 0080-elements-1.js |
| mlOn | 2755 | 1 | — | 0080-elements-1.js |
| mlSetup | 2766 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2795 | 1 | — | 0080-elements-1.js |
| mlFromField | 2798 | 12 | — | 0080-elements-1.js |
| mlChanged | 2811 | 12 | — | 0080-elements-1.js |
| mlWords | 2824 | 5 | — | 0080-elements-1.js |
| mlTeX | 2834 | 15 | — | 0080-elements-1.js |
| mlInsert | 2850 | 11 | — | 0080-elements-1.js |
| mlAction | 2862 | 9 | — | 0080-elements-1.js |
| action | 2871 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2961 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3079 | 14 | — | 0080-elements-1.js |
| autosize | 3093 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3115 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3122 | 15 | — | 0080-elements-1.js |
| revealX | 3137 | 15 | — | 0080-elements-1.js |
| focusExpr | 3152 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3170 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3203 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3219 | 7 | — | 0090-elements-2.js |
| normalizeField | 3226 | 7 | — | 0090-elements-2.js |
| noteField | 3243 | 9 | — | 0090-elements-2.js |
| stepField | 3252 | 13 | — | 0090-elements-2.js |
| syncTyping | 3267 | 1 | — | 0090-elements-2.js |
| exprChanged | 3268 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3289 | 1 | — | 0090-elements-2.js |
| asRead | 3290 | 1 | — | 0090-elements-2.js |
| treeProblem | 3292 | 16 | — | 0090-elements-2.js |
| isOpen | 3309 | 1 | — | 0090-elements-2.js |
| updateMathView | 3313 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3343 | 8 | — | 0090-elements-2.js |
| mathMarks | 3354 | 9 | — | 0090-elements-2.js |
| naturalSource | 3366 | 8 | — | 0090-elements-2.js |
| revealAt | 3374 | 10 | — | 0090-elements-2.js |
| revealIn | 3385 | 5 | — | 0090-elements-2.js |
| inputNotes | 3422 | 74 | — | 0090-elements-2.js |
| withNotes | 3498 | 10 | — | 0090-elements-2.js |
| previewFor | 3510 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3537 | 9 | — | 0090-elements-2.js |
| previewRefs | 3549 | 9 | — | 0090-elements-2.js |
| runPreview | 3558 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3595 | 16 | — | 0090-elements-2.js |
| shownText | 3612 | 6 | — | 0090-elements-2.js |
| displayResult | 3618 | 6 | — | 0090-elements-2.js |
| copyResultText | 3626 | 5 | — | 0090-elements-2.js |
| latexOf | 3634 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3668 | 20 | — | 0090-elements-2.js |
| ungroupText | 3690 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3696 | 4 | — | 0090-elements-2.js |
| resultText | 3700 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3711 | 40 | — | 0090-elements-2.js |
| supText | 3764 | 1 | — | 0090-elements-2.js |
| topApprox | 3766 | 13 | — | 0090-elements-2.js |
| resultLines | 3780 | 7 | — | 0090-elements-2.js |
| hasUnits | 3788 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3794 | 7 | — | 0090-elements-2.js |
| numberNodes | 3804 | 41 | — | 0090-elements-2.js |
| plainInto | 3846 | 14 | — | 0090-elements-2.js |
| groupText | 3866 | 14 | — | 0090-elements-2.js |
| mathWords | 3884 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3948 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3979 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4016 | 7 | — | 0090-elements-2.js |
| showResult | 4023 | 20 | — | 0090-elements-2.js |
| showReply | 4043 | 1 | — | 0090-elements-2.js |
| fitLines | 4046 | 27 | — | 0090-elements-2.js |
| isMathWord | 4076 | 1 | — | 0090-elements-2.js |
| mathResult | 4079 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4220 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4221 | 6 | — | 0090-elements-2.js |
| localMessage | 4227 | 13 | — | 0090-elements-2.js |
| sayable | 4248 | 1 | — | 0090-elements-2.js |
| POLE | 4249 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4250 | 1 | — | 0090-elements-2.js |
| typedCall | 4252 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4256 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4267 | 1 | — | 0100-giac-1.js |
| casKind | 4271 | 4 | — | 0100-giac-1.js |
| casUnsolved | 4276 | 7 | — | 0100-giac-1.js |
| typedDecimal | 4286 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4287 | 5 | — | 0100-giac-1.js |
| casAntiOdd | 4296 | 7 | — | 0100-giac-1.js |
| casHint | 4304 | 13 | — | 0100-giac-1.js |
| casLoad | 4320 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4324 | 9 | — | 0100-giac-1.js |
| casFailText | 4335 | 1 | — | 0100-giac-1.js |
| casPlain | 4342 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4343 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4348 | 6 | — | 0100-giac-1.js |
| casSame | 4356 | 5 | — | 0100-giac-1.js |
| casNum | 4377 | 6 | — | 0100-giac-1.js |
| casClose | 4385 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4390 | 1 | — | 0100-giac-1.js |
| listOf | 4391 | 1 | — | 0100-giac-1.js |
| casCheck | 4392 | 106 | — | 0100-giac-1.js |
| casBoolNum | 4499 | 5 | — | 0100-giac-1.js |
| casDefinite | 4509 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4561 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4591 | 21 | — | 0100-giac-1.js |
| topSplit | 4613 | 9 | — | 0100-giac-1.js |
| casAngled | 4627 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4633 | 12 | — | 0100-giac-1.js |
| casSigned | 4648 | 9 | — | 0100-giac-1.js |
| casTry | 4657 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4792 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4813 | 57 | — | 0100-giac-1.js |
| topArgs | 4871 | 10 | — | 0100-giac-1.js |
| orderNote | 4885 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4888 | 1 | — | 0100-giac-1.js |
| engineForm | 4889 | 1 | — | 0100-giac-1.js |
| exactAgain | 4900 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4911 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4948 | 15 | — | 0100-giac-1.js |
| quantityName | 4963 | 1 | — | 0100-giac-1.js |
| dimText | 4965 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4977 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4982 | 25 | — | 0100-giac-1.js |
| showPreview | 5015 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5027 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5028 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5029 | 36 | — | 0100-giac-1.js |
| inchHint | 5068 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5079 | 1 | — | 0100-giac-1.js |
| symbolNote | 5082 | 20 | — | 0100-giac-1.js |
| inchNote | 5102 | 11 | — | 0100-giac-1.js |
| cutMessage | 5114 | 6 | — | 0100-giac-1.js |
| commit | 5132 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5144 | 253 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5412 | 1 | — | 0100-giac-1.js |
| keptStale | 5413 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5415 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5419 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5426 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5470 | 19 | — | 0100-giac-1.js |
| releaseKept | 5491 | 31 | kept | 0100-giac-1.js |
| keptCut | 5528 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5576 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5600 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5610 | 16 | — | 0100-giac-1.js |
| definitionMade | 5626 | 30 | — | 0100-giac-1.js |
| setInput | 5656 | 9 | — | 0100-giac-1.js |
| hasAns | 5671 | 1 | — | 0110-giac-2.js |
| ansResolved | 5672 | 13 | — | 0110-giac-2.js |
| ansAgain | 5690 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5714 | 7 | — | 0110-giac-2.js |
| announce | 5746 | 7 | — | 0110-giac-2.js |
| formBoxes | 5779 | 1 | — | 0110-giac-2.js |
| cfRow | 5781 | 1 | — | 0110-giac-2.js |
| cfCol | 5782 | 1 | — | 0110-giac-2.js |
| cfOp | 5783 | 1 | — | 0110-giac-2.js |
| cfBig | 5784 | 1 | — | 0110-giac-2.js |
| cfT | 5785 | 1 | — | 0110-giac-2.js |
| cfLbl | 5786 | 1 | — | 0110-giac-2.js |
| textWidth | 5886 | 1 | — | 0110-giac-2.js |
| cfTeX | 5888 | 1 | — | 0110-giac-2.js |
| renderTeX | 5889 | 4 | — | 0110-giac-2.js |
| scanBox | 5897 | 11 | — | 0110-giac-2.js |
| boxText | 5909 | 5 | — | 0110-giac-2.js |
| isName | 5914 | 1 | — | 0110-giac-2.js |
| asUnknown | 5917 | 5 | — | 0110-giac-2.js |
| formUnknown | 5925 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5927 | 9 | — | 0110-giac-2.js |
| formVar | 5937 | 5 | — | 0110-giac-2.js |
| formValue | 5942 | 10 | — | 0110-giac-2.js |
| eqNames | 5953 | 4 | — | 0110-giac-2.js |
| countEq | 5957 | 1 | — | 0110-giac-2.js |
| formProblems | 5959 | 36 | — | 0110-giac-2.js |
| formMissing | 5996 | 9 | — | 0110-giac-2.js |
| openForm | 6006 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6129 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6191 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6215 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6265 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6269 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6304 | 7 | — | 0110-giac-2.js |
| showCellPos | 6311 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6316 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6344 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6354 | 1 | — | 0110-giac-2.js |
| buildEquations | 6355 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6389 | 2 | — | 0110-giac-2.js |
| removeEquation | 6391 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6402 | 6 | — | 0110-giac-2.js |
| eqSide | 6409 | 5 | — | 0110-giac-2.js |
| solveExpr | 6414 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6428 | 4 | — | 0110-giac-2.js |
| closeForm | 6432 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6444 | 4 | — | 0110-giac-2.js |
| focusBox | 6451 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6460 | 11 | — | 0110-giac-2.js |
| formEnter | 6474 | 17 | — | 0110-giac-2.js |
| formChanged | 6491 | 67 | — | 0110-giac-2.js |
| revealResult | 6562 | 14 | — | 0110-giac-2.js |
| formInsert | 6577 | 17 | — | 0110-giac-2.js |
| formCalculate | 6594 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6627 | 8 | — | 0110-giac-2.js |
| formRestore | 6635 | 8 | — | 0110-giac-2.js |
| formRemember | 6644 | 19 | — | 0110-giac-2.js |
| keepDraft | 6666 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6671 | 5 | — | 0110-giac-2.js |
| formStep | 6677 | 14 | — | 0110-giac-2.js |
| formClear | 6691 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6702 | 23 | — | 0110-giac-2.js |
| matrixCells | 6726 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6736 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6749 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6766 | 11 | — | 0110-giac-2.js |
| pasteValue | 6779 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6787 | 10 | — | 0110-giac-2.js |
| pastedValues | 6798 | 12 | — | 0110-giac-2.js |
| pasteText | 6812 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6818 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6885 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6894 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6923 | 27 | — | 0110-giac-2.js |
| parseBlock | 6950 | 17 | — | 0110-giac-2.js |
| formPaste | 6967 | 42 | — | 0110-giac-2.js |
| splitTop | 7011 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7022 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7065 | 8 | — | 0110-giac-2.js |
| hasX | 7079 | 1 | — | 0110-giac-2.js |
| r6 | 7080 | 1 | — | 0110-giac-2.js |
| eqVars | 7081 | 4 | — | 0110-giac-2.js |
| formGraphable | 7085 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7105 | 11 | — | 0110-giac-2.js |
| around | 7116 | 1 | — | 0110-giac-2.js |
| pairText | 7117 | 1 | — | 0110-giac-2.js |
| formGraph | 7118 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7202 | 11 | — | 0120-giac-3.js |
| plotSystem | 7214 | 15 | — | 0120-giac-3.js |
| matrixRows | 7240 | 15 | — | 0120-giac-3.js |
| graphRoute | 7255 | 32 | — | 0120-giac-3.js |
| graphOf | 7287 | 23 | — | 0120-giac-3.js |
| graphLabel | 7311 | 2 | — | 0120-giac-3.js |
| plottable | 7318 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7327 | 1 | — | 0120-giac-3.js |
| beforeClose | 7329 | 4 | — | 0120-giac-3.js |
| selectBox | 7335 | 17 | — | 0120-giac-3.js |
| firstPart | 7354 | 5 | — | 0120-giac-3.js |
| referenceParts | 7372 | 1 | — | 0120-giac-3.js |
| referenceText | 7373 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7374 | 1 | — | 0120-giac-3.js |
| lineRefs | 7376 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7377 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7399 | 16 | — | 0120-giac-3.js |
| rowValue | 7445 | 7 | — | 0120-giac-3.js |
| insertText | 7455 | 8 | — | 0120-giac-3.js |
| wrapValue | 7463 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7477 | 7 | — | 0120-giac-3.js |
| roundHowText | 7485 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7491 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7516 | 4 | — | 0120-giac-3.js |
| wideDec | 7523 | 1 | — | 0120-giac-3.js |
| withZeros | 7525 | 5 | — | 0120-giac-3.js |
| sureZeros | 7531 | 11 | — | 0120-giac-3.js |
| halfUlp | 7543 | 6 | — | 0120-giac-3.js |
| keptValue | 7556 | 7 | — | 0120-giac-3.js |
| applyUnc | 7565 | 12 | — | 0120-giac-3.js |
| settlePM | 7581 | 1 | — | 0120-giac-3.js |
| settleUnc | 7586 | 22 | — | 0120-giac-3.js |
| pmRight | 7625 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7626 | 1 | — | 0120-giac-3.js |
| lossKind | 7627 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7642 | 1 | — | 0120-giac-3.js |
| lossFound | 7645 | 17 | — | 0120-giac-3.js |
| settleLoss | 7664 | 31 | — | 0120-giac-3.js |
| lossPreview | 7697 | 6 | — | 0120-giac-3.js |
| decParts | 7705 | 6 | — | 0120-giac-3.js |
| sigDigits | 7712 | 1 | — | 0120-giac-3.js |
| roundSig | 7714 | 12 | — | 0120-giac-3.js |
| decAgree | 7727 | 7 | — | 0120-giac-3.js |
| curPrecision | 7735 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7739 | 1 | — | 0120-giac-3.js |
| ansBack | 7755 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7773 | 1 | — | 0120-giac-3.js |
| bigGet | 7779 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7782 | 1 | — | 0120-giac-3.js |
| bigTried | 7783 | 1 | — | 0120-giac-3.js |
| hpGet | 7784 | 1 | — | 0120-giac-3.js |
| selUnc | 7788 | 5 | — | 0120-giac-3.js |
| lineUsable | 7794 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7796 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7800 | 5 | — | 0120-giac-3.js |
| refApprox | 7806 | 12 | — | 0120-giac-3.js |
| refineRefs | 7822 | 31 | — | 0120-giac-3.js |
| askExact | 7859 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7867 | 10 | — | 0120-giac-3.js |
| knowSure | 7879 | 26 | — | 0120-giac-3.js |
| sureRefs | 7906 | 1 | — | 0120-giac-3.js |
| lineAgain | 7912 | 1 | — | 0120-giac-3.js |
| bigExact | 7913 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7955 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7967 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7973 | 4 | — | 0120-giac-3.js |
| insertResult | 7978 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8016 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8025 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8027 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8033 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8034 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8042 | 1 | — | 0120-giac-3.js |
| renderHistory | 8050 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8089 | 4 | — | 0120-giac-3.js |
| drawOlder | 8093 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8108 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8112 | 12 | — | 0120-giac-3.js |
| historyItem | 8125 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8188 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8214 | 16 | — | 0120-giac-3.js |
| oneItems | 8236 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8237 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8238 | 11 | — | 0120-giac-3.js |
| oneLines | 8249 | 14 | — | 0120-giac-3.js |
| edgeFade | 8265 | 6 | — | 0120-giac-3.js |
| fadeSel | 8275 | 1 | — | 0120-giac-3.js |
| fadesIn | 8276 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8289 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8298 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8324 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8375 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8376 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8384 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8418 | 92 | — | 0120-giac-3.js |
| functionOfX | 8513 | 8 | — | 0120-giac-3.js |
| outerParens | 8522 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8541 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8600 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8610 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8620 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8633 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8637 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8649 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8662 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8665 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8685 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8691 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8692 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8699 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8729 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8730 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8734 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8754 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8872 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8919 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9108 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9173 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9205 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9226 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10340 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10354 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10357 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10363 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10364 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10381 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10385 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10386 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10398 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10409 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10471 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10510 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10639 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10681 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10688 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10689 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10701 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10702 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10703 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10704 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10710 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10736 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10744 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10810 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10852 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10861 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10870 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10879 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10889 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10903 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10919 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10924 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10936 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10937 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10939 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10942 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10949 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10961 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10962 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10964 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10973 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10988 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10999 | 1 | — | 0150-a-line-of-the.js |
| withAns | 11000 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11017 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11033 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11048 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11062 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11063 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11065 | 43 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11113 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11131 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11139 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11160 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11161 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11172 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11185 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11219 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11233 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11387 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11396 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11414 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11423 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11444 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11450 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11471 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11477 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11487 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11502 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11534 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11539 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11578 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11607 | 17 | — | 0150-a-line-of-the.js |
| panel | 11626 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11671 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11740 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11748 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11769 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11774 | 14 | — | 0160-examples.js |
| runStarter | 11788 | 6 | nextOpts | 0160-examples.js |
| useExample | 11938 | 5 | — | 0160-examples.js |
| openExamples | 11943 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11977 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12012 | 7 | — | 0170-catalogs.js |
| catName | 12056 | 1 | — | 0170-catalogs.js |
| openCatalog | 12175 | 73 | — | 0170-catalogs.js |
| catalogRow | 12248 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12282 | 11 | — | 0170-catalogs.js |
| useItem | 12293 | 5 | — | 0170-catalogs.js |
| unitText | 12335 | 5 | — | 0170-catalogs.js |
| loadSugData | 12340 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12347 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12375 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12391 | 15 | — | 0170-catalogs.js |
| unitsIn | 12408 | 14 | — | 0170-catalogs.js |
| unitNote | 12422 | 1 | — | 0170-catalogs.js |
| conversionChips | 12457 | 13 | — | 0170-catalogs.js |
| nameChips | 12472 | 40 | — | 0170-catalogs.js |
| unitCategory | 12513 | 4 | — | 0170-catalogs.js |
| showSuggest | 12517 | 11 | — | 0170-catalogs.js |
| applySuggest | 12529 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12550 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12592 | 62 | — | 0170-catalogs.js |
| argContext | 12659 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12677 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12713 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12741 | 1 | — | 0180-plot.js |
| topParts | 12743 | 12 | — | 0180-plot.js |
| topEquals | 12756 | 9 | — | 0180-plot.js |
| lineItems | 12768 | 28 | — | 0180-plot.js |
| equal2dKey | 12800 | 1 | — | 0180-plot.js |
| equal2dFor | 12801 | 9 | — | 0180-plot.js |
| plotItems | 12810 | 7 | — | 0180-plot.js |
| itemDefines | 12820 | 1 | — | 0180-plot.js |
| boxKind | 12834 | 1 | — | 0180-plot.js |
| tRange | 12836 | 1 | — | 0180-plot.js |
| sampleCurve | 12838 | 27 | — | 0180-plot.js |
| marchCells | 12867 | 48 | — | 0180-plot.js |
| gridAxis | 12915 | 1 | — | 0180-plot.js |
| computeImplicit | 12917 | 50 | — | 0180-plot.js |
| implicitWindow | 12968 | 8 | — | 0180-plot.js |
| shownExpr | 12979 | 1 | — | 0180-plot.js |
| setItems | 12980 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13020 | 1 | — | 0190-sliders.js |
| sliderLetters | 13022 | 10 | — | 0190-sliders.js |
| withSliders | 13033 | 7 | — | 0190-sliders.js |
| sliderOf | 13043 | 9 | — | 0190-sliders.js |
| sliderSet | 13052 | 5 | — | 0190-sliders.js |
| sliderValues | 13057 | 5 | — | 0190-sliders.js |
| sliderShown | 13062 | 1 | — | 0190-sliders.js |
| sliderBox | 13065 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13193 | 22 | — | 0190-sliders.js |
| sliderGif | 13217 | 39 | — | 0190-sliders.js |
| frameWithBand | 13257 | 12 | — | 0190-sliders.js |
| closedCurve | 13271 | 6 | — | 0190-sliders.js |
| selfCrossings | 13283 | 35 | — | 0190-sliders.js |
| crossesItself | 13318 | 38 | — | 0190-sliders.js |
| overlapShare | 13359 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13395 | 1 | — | 0190-sliders.js |
| curveValue | 13396 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13412 | 23 | — | 0190-sliders.js |
| computeCurves | 13435 | 12 | — | 0190-sliders.js |
| curvesBox | 13448 | 8 | — | 0190-sliders.js |
| drawCurves | 13456 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13476 | 10 | — | 0190-sliders.js |
| openPlot | 13486 | 204 | — | 0190-sliders.js |
| openPlotWith | 13698 | 30 | — | 0190-sliders.js |
| askEngine | 13733 | 4 | — | 0190-sliders.js |
| askNumber | 13742 | 4 | — | 0190-sliders.js |
| askText | 13748 | 1 | — | 0190-sliders.js |
| noAnswer | 13751 | 1 | — | 0190-sliders.js |
| withoutC | 13755 | 8 | — | 0190-sliders.js |
| applyPending | 13764 | 45 | — | 0190-sliders.js |
| compute | 13809 | 98 | — | 0190-sliders.js |
| autoView | 13907 | 50 | — | 0190-sliders.js |
| ctlRoom | 13958 | 4 | — | 0190-sliders.js |
| withoutRoom | 13963 | 5 | — | 0190-sliders.js |
| gifRoom | 13969 | 5 | — | 0190-sliders.js |
| niceStep | 13974 | 6 | — | 0190-sliders.js |
| engineNum | 13981 | 3 | — | 0190-sliders.js |
| fmt | 13985 | 7 | — | 0190-sliders.js |
| gridValues | 13994 | 8 | — | 0190-sliders.js |
| viewOk | 14003 | 4 | — | 0190-sliders.js |
| draw | 14007 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14118 | 27 | — | 0190-sliders.js |
| shortValue | 14147 | 10 | — | 0190-sliders.js |
| zoom | 14157 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14188 | 134 | — | 0190-sliders.js |
| showPoint | 14322 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14348 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14396 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14397 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14402 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14418 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14422 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14423 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14438 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14467 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14477 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14498 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14550 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14554 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14555 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14557 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14561 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14572 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14583 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14593 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14619 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14635 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14656 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14663 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14670 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14689 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14707 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14709 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14722 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14749 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14751 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14756 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14769 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14777 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14779 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14799 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14822 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14828 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14835 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14854 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14885 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14897 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14910 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14912 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14917 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14923 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14924 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14926 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14927 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14934 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14945 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14973 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15041 | 62 | — | 0230-area.js |
| syncAreaBox | 15104 | 8 | — | 0230-area.js |
| setAreaOpen | 15114 | 11 | — | 0230-area.js |
| revToggled | 15127 | 11 | — | 0230-area.js |
| revFailed | 15146 | 6 | — | 0230-area.js |
| revLit | 15152 | 1 | — | 0230-area.js |
| revTo3d | 15153 | 25 | — | 0230-area.js |
| revHint | 15180 | 13 | — | 0230-area.js |
| revReady | 15195 | 7 | — | 0230-area.js |
| buildShapes | 15206 | 27 | — | 0230-area.js |
| buildShapes2d | 15233 | 1 | — | 0230-area.js |
| drawShape2d | 15236 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15248 | 23 | — | 0230-area.js |
| areaG | 15271 | 1 | — | 0230-area.js |
| areaTyped | 15275 | 1 | — | 0230-area.js |
| areaPairChanged | 15276 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15348 | 16 | — | 0230-area.js |
| findCrossings | 15368 | 35 | — | 0230-area.js |
| crossingsOver | 15406 | 12 | — | 0230-area.js |
| niceNumber | 15420 | 14 | — | 0230-area.js |
| short | 15434 | 1 | — | 0230-area.js |
| numberPart | 15436 | 4 | — | 0230-area.js |
| splitRoots | 15441 | 8 | — | 0230-area.js |
| computeArea | 15452 | 11 | — | 0230-area.js |
| areaKey | 15464 | 4 | — | 0230-area.js |
| showAreaMode | 15468 | 7 | — | 0230-area.js |
| setAreaMode | 15475 | 11 | — | 0230-area.js |
| revealArea | 15487 | 9 | — | 0230-area.js |
| computeAreaOnly | 15497 | 75 | — | 0230-area.js |
| seriesY | 15574 | 11 | — | 0230-area.js |
| drawArea | 15585 | 88 | — | 0230-area.js |
| fmtK | 15674 | 5 | — | 0230-area.js |
| revState | 15680 | 4 | — | 0230-area.js |
| revUndoable | 15684 | 12 | — | 0230-area.js |
| revRestore | 15696 | 7 | — | 0230-area.js |
| revOpen | 15704 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15723 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15724 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15726 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15731 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15743 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15746 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15761 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15795 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15802 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15810 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15831 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15841 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15845 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15900 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15902 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16040 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16067 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16149 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16293 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16325 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16338 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16354 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16355 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16357 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16369 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16382 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16389 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16393 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16404 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16610 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16627 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16792 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16810 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16813 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16837 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16857 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16864 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16889 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16902 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16968 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17081 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17116 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17129 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17159 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17181 | 1 | — | 0260-volume.js |
| shapeTo3d | 17183 | 7 | — | 0260-volume.js |
| buildVolume3d | 17190 | 143 | — | 0260-volume.js |
| volumeAuto | 17335 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17347 | 6 | — | 0260-volume.js |
| drawSphere | 17355 | 26 | — | 0260-volume.js |
| clearVolume | 17382 | 8 | — | 0260-volume.js |
| setVolumeShade | 17392 | 15 | — | 0260-volume.js |
| solidNow | 17415 | 7 | — | 0260-volume.js |
| showSolidValues | 17422 | 17 | — | 0260-volume.js |
| solidRefresh | 17440 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17445 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17452 | 30 | — | 0260-volume.js |
| volumeSetup | 17483 | 10 | — | 0260-volume.js |
| realRegion | 17503 | 10 | — | 0260-volume.js |
| findRealRegion | 17513 | 58 | — | 0260-volume.js |
| signChanges | 17572 | 9 | — | 0260-volume.js |
| polar | 17581 | 1 | — | 0260-volume.js |
| regionExpr | 17584 | 6 | — | 0260-volume.js |
| regionNumeric | 17592 | 10 | — | 0260-volume.js |
| regionDigits | 17603 | 1 | — | 0260-volume.js |
| regionExact | 17609 | 1 | — | 0260-volume.js |
| regionIntegral | 17612 | 9 | — | 0260-volume.js |
| aboutValue | 17622 | 1 | — | 0260-volume.js |
| computeVolume | 17625 | 32 | — | 0260-volume.js |
| encOffer | 17660 | 9 | — | 0260-volume.js |
| computeSurface | 17671 | 64 | — | 0260-volume.js |
| encD | 17758 | 1 | — | 0260-volume.js |
| encGrid | 17760 | 5 | — | 0260-volume.js |
| encParts | 17766 | 22 | — | 0260-volume.js |
| encEdge | 17790 | 14 | — | 0260-volume.js |
| nearSimples | 17805 | 12 | — | 0260-volume.js |
| nearSimple | 17817 | 1 | — | 0260-volume.js |
| shiftSq | 17819 | 1 | — | 0260-volume.js |
| encValues | 17821 | 1 | — | 0260-volume.js |
| encRound | 17823 | 39 | — | 0260-volume.js |
| encRect | 17864 | 33 | — | 0260-volume.js |
| encSum | 17899 | 28 | — | 0260-volume.js |
| encNumeric | 17929 | 6 | — | 0260-volume.js |
| encText | 17936 | 12 | — | 0260-volume.js |
| encExpr | 17950 | 13 | — | 0260-volume.js |
| encIntegral | 17965 | 20 | — | 0260-volume.js |
| encRegion | 17988 | 34 | — | 0260-volume.js |
| computeEnclosed | 18023 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18113 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18114 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18127 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18139 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18160 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18162 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18262 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18335 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18352 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18352 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18354 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18361 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18376 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18384 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18390 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18424 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18434 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18446 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18530 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18536 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18545 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18618 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18620 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18629 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18654 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18685 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18751 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18771 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18784 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18795 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18796 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18802 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18852 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18853 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18859 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18883 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18892 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18923 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18930 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18933 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18940 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18958 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18962 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18986 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18993 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18998 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18999 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19183 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19196 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19246 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19254 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19270 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19304 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19322 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19323 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19330 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19336 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19348 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19353 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19368 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19387 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19408 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19458 | 10 | — | 0290-3d-plot-1.js |
| labText | 19469 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19472 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19473 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19484 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19499 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19504 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19523 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19538 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19567 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19569 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19571 | 1 | — | 0290-3d-plot-1.js |
| digits | 19573 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19583 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19587 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19594 | 29 | — | 0290-3d-plot-1.js |
| digText | 19624 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19633 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19635 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19637 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19641 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19653 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19733 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19742 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19758 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19765 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19938 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19965 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19994 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20015 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20027 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20040 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20053 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20111 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20114 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20143 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20221 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20252 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20293 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20338 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20345 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20351 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20360 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20365 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20371 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20372 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20373 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20377 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20378 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20379 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20387 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20439 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20463 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20520 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20550 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20581 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20605 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20612 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20667 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20674 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20885 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20904 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20947 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20950 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20951 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20953 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20957 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20963 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21078 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21127 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21147 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21282 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21295 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21352 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21473 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21638 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21681 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21881 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21902 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21904 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21915 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21934 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21965 | 1 | — | 0310-3d-plot-3.js |
| pp | 21967 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21970 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21977 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21987 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21994 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22032 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22072 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22080 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22087 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22117 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22119 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22126 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22143 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22157 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22232 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22347 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22417 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22446 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22499 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22524 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22583 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22595 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22847 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22851 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23634 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23647 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23668 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23699 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23919 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23920 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23922 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23931 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23932 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23934 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23937 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23938 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23944 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23955 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23956 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23969 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24002 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24016 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24036 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24059 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24083 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24104 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24119 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24139 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24165 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24175 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24199 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24212 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24238 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24775 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24781 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24783 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24802 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24860 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24864 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24870 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24878 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24890 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25094 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25097 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25100 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25101 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25102 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25128 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25135 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25147 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25156 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25176 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25199 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25205 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25209 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25228 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25266 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25310 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25344 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25346 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25347 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25353 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25355 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25367 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25380 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25392 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25403 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25422 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25435 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25457 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25464 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25476 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25481 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25526 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25554 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25569 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25606 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25674 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25894 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25919 | 14 | — | 0380-user-definitions.js |
| noteNames | 25934 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25950 | 26 | — | 0380-user-definitions.js |
| renameDef | 25980 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25989 | 1 | — | 0380-user-definitions.js |
| openDefs | 25990 | 147 | — | 0380-user-definitions.js |
| updateVarsBtn | 26138 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26146 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26165 | 9 | — | 0390-exchange-rates.js |
| openRates | 26174 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26208 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26218 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26219 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26228 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26239 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26249 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26293 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26314 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26326 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26339 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26352 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26353 | 28 | — | 0400-history-search-selection.js |
| selKey | 26386 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26387 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26411 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26436 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26444 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26472 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26480 | 12 | — | 0400-history-search-selection.js |
| selMore | 26492 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26565 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26570 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26582 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26583 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26599 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26608 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26633 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26658 | 12 | — | 0410-memory-keys.js |
| showMemory | 26670 | 6 | — | 0410-memory-keys.js |
| memOp | 26682 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26699 | 3 | — | 0410-memory-keys.js |
| memAdd | 26702 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26753 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26770 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26780 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26786 | 5 | — | 0420-what-is-new.js |
| closeNews | 26793 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26794 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26839 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26862 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26863 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26866 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26877 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26879 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26908 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26918 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26923 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26932 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26982 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26984 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27000 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27009 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27018 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27036 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27058 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27076 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27085 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27102 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27105 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27111 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27120 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27130 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27141 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27165 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27186 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27187 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27201 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27207 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27213 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27228 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27332 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27339 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27367 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27373 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27382 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27389 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27398 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27403 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27408 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27409 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27410 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27419 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27424 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27435 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27442 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27466 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27469 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27486 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27517 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27524 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27527 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27530 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27534 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27545 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27564 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27783 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27801 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27803 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27811 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27814 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27823 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27830 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27837 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27865 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27866 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27870 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27882 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27896 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27958 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27991 | 83 | — | 0440-everyday-calculations.js |
| splitExact | 28082 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28095 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28128 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28191 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28193 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28229 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28236 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28238 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28239 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28241 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28241 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28242 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28244 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28246 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28247 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28250 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28254 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28254 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28256 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28257 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28258 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28260 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28262 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28275 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28281 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28284 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28285 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28289 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28350 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28360 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28370 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28473 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28548 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28598 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28671 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28711 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28716 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28722 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28780 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28787 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28789 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28809 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28810 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28811 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28813 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28816 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28817 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28863 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28878 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28882 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28888 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28894 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28940 | 1 | — | 0450-conversion.js |
| fuelFrom | 28941 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28944 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28963 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28965 | 5 | — | 0460-statistics-1.js |
| statNum | 28971 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28986 | 5 | — | 0460-statistics-1.js |
| statVal | 28995 | 4 | — | 0460-statistics-1.js |
| statPlain | 29007 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29018 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29030 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29042 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29055 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29062 | 4 | — | 0460-statistics-1.js |
| statMedian | 29072 | 1 | — | 0460-statistics-1.js |
| statSum | 29076 | 5 | — | 0460-statistics-1.js |
| statOne | 29082 | 17 | — | 0460-statistics-1.js |
| allSame | 29102 | 1 | — | 0460-statistics-1.js |
| statLine | 29105 | 17 | — | 0460-statistics-1.js |
| statR2 | 29124 | 10 | — | 0460-statistics-1.js |
| statModels | 29135 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29254 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29264 | 14 | — | 0460-statistics-1.js |
| slipKey | 29306 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29308 | 155 | — | 0460-statistics-1.js |
| importDecode | 29478 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29495 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29516 | 7 | — | 0460-statistics-1.js |
| importParse | 29524 | 33 | — | 0460-statistics-1.js |
| importFailText | 29557 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29568 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29583 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29658 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29682 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29688 | 2 | — | 0460-statistics-1.js |
| noteWord | 29692 | 1 | — | 0460-statistics-1.js |
| noteUses | 29694 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29708 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30384 | 9 | — | 0460-statistics-1.js |
| DISTS | 30394 | 7 | — | 0460-statistics-1.js |
| distCheck | 30403 | 7 | — | 0460-statistics-1.js |
| distPdf | 30411 | 14 | — | 0460-statistics-1.js |
| distMoments | 30446 | 7 | — | 0470-statistics-2.js |
| distRange | 30453 | 8 | — | 0470-statistics-2.js |
| distExpr | 30467 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30484 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30527 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30555 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30571 | 8 | — | 0470-statistics-2.js |
| tickNum | 30579 | 1 | — | 0470-statistics-2.js |
| binStep | 30583 | 10 | — | 0470-statistics-2.js |
| statPoly | 30594 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30615 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30617 | 1 | — | 0470-statistics-2.js |
| statsNow | 30623 | 1 | — | 0470-statistics-2.js |
| statsWith | 30630 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30642 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30665 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30679 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31417 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31802 | 1 | — | 0480-tools-1.js |
| toolMatches | 31803 | 6 | — | 0480-tools-1.js |
| toolTexts | 31814 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31827 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31836 | 4 | — | 0480-tools-1.js |
| toolMoment | 31845 | 1 | — | 0480-tools-1.js |
| toolCopy | 31846 | 1 | — | 0480-tools-1.js |
| toolKeep | 31847 | 1 | — | 0480-tools-1.js |
| toolMemo | 31849 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31850 | 1 | — | 0480-tools-1.js |
| itApi | 31851 | 8 | — | 0480-tools-1.js |
| loadCAD | 31860 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31866 | 4 | — | 0480-tools-1.js |
| cadApi | 31870 | 12 | — | 0480-tools-1.js |
| openCAD | 31882 | 4 | — | 0480-tools-1.js |
| pickCad | 31888 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31913 | 8 | — | 0480-tools-1.js |
| cadArrived | 31921 | 26 | — | 0480-tools-1.js |
| loadAR | 31948 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31951 | 4 | — | 0480-tools-1.js |
| arApi | 31957 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31964 | 3 | — | 0480-tools-1.js |
| loadTech | 31970 | 4 | — | 0480-tools-1.js |
| jsonOf | 31974 | 1 | — | 0480-tools-1.js |
| techApi | 31975 | 23 | — | 0480-tools-1.js |
| openTech | 31998 | 3 | — | 0480-tools-1.js |
| addToolLine | 32003 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32017 | 1 | — | 0480-tools-1.js |
| itKindOf | 32022 | 15 | — | 0480-tools-1.js |
| itWork | 32037 | 4 | — | 0480-tools-1.js |
| itPreview | 32042 | 8 | — | 0480-tools-1.js |
| itCommit | 32051 | 8 | — | 0480-tools-1.js |
| updateItBand | 32062 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32078 | 3 | — | 0480-tools-1.js |
| useTool | 32081 | 11 | — | 0480-tools-1.js |
| toolRow | 32092 | 5 | — | 0480-tools-1.js |
| openTools | 32097 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32163 | 2 | — | 0480-tools-1.js |
| PV | 32166 | 23 | — | 0480-tools-1.js |
| PHYS | 32191 | 144 | — | 0480-tools-1.js |
| sigDigits | 32336 | 8 | — | 0480-tools-1.js |
| sigRound | 32346 | 13 | — | 0480-tools-1.js |
| unitShow | 32360 | 1 | — | 0480-tools-1.js |
| supNum | 32361 | 1 | — | 0480-tools-1.js |
| unitDim | 32364 | 8 | — | 0480-tools-1.js |
| physValue | 32374 | 14 | — | 0480-tools-1.js |
| physParse | 32389 | 6 | — | 0480-tools-1.js |
| physSolve | 32396 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32437 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32638 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32639 | 1 | — | 0480-tools-1.js |
| prRng | 32642 | 5 | — | 0480-tools-1.js |
| prGcd | 32647 | 1 | — | 0480-tools-1.js |
| prQ | 32648 | 1 | — | 0480-tools-1.js |
| prQtext | 32649 | 1 | — | 0480-tools-1.js |
| prPoly | 32652 | 9 | — | 0480-tools-1.js |
| prMake | 32662 | 75 | — | 0480-tools-1.js |
| prSteps | 32738 | 1 | — | 0480-tools-1.js |
| prAsk | 32739 | 6 | — | 0480-tools-1.js |
| prAnswer | 32746 | 8 | — | 0480-tools-1.js |
| prParts | 32755 | 7 | — | 0480-tools-1.js |
| prJudge | 32763 | 23 | — | 0480-tools-1.js |
| prHint | 32787 | 11 | — | 0480-tools-1.js |
| prRedo | 32798 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32799 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32800 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32804 | 2 | — | 0480-tools-1.js |
| prIsIT | 32806 | 1 | — | 0480-tools-1.js |
| prSub | 32807 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32808 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32809 | 76 | — | 0480-tools-1.js |
| prAskIT | 32885 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32911 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32923 | 18 | — | 0480-tools-1.js |
| prHintIT | 32942 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32970 | 32 | — | 0480-tools-1.js |
| itGoName | 33118 | 6 | — | 0490-tools-2.js |
| itGo | 33124 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33129 | 23 | — | 0490-tools-2.js |
| openITIndex | 33152 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33166 | 13 | — | 0490-tools-2.js |
| prPrint | 33179 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33189 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33299 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33383 | 1 | — | 0490-tools-2.js |
| cardOf | 33392 | 1 | — | 0490-tools-2.js |
| levelName | 33393 | 1 | — | 0490-tools-2.js |
| openLearn | 33394 | 30 | — | 0490-tools-2.js |
| cardGraph | 33425 | 34 | — | 0490-tools-2.js |
| cardExample | 33463 | 18 | — | 0490-tools-2.js |
| cardSection | 33481 | 1 | — | 0490-tools-2.js |
| symLearned | 33498 | 1 | — | 0490-tools-2.js |
| symDictInto | 33499 | 26 | — | 0490-tools-2.js |
| symExample | 33529 | 7 | — | 0490-tools-2.js |
| symSlider | 33537 | 25 | — | 0490-tools-2.js |
| openSymCard | 33563 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33590 | 33 | — | 0490-tools-2.js |
| openCard | 33624 | 34 | — | 0490-tools-2.js |
| autoArgs | 33659 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33669 | 27 | — | 0490-tools-2.js |
| keyWhere | 33700 | 8 | — | 0490-tools-2.js |
| howShown | 33708 | 1 | — | 0490-tools-2.js |
| howGo | 33709 | 1 | — | 0490-tools-2.js |
| howRow | 33710 | 9 | — | 0490-tools-2.js |
| cardForLine | 33720 | 24 | — | 0490-tools-2.js |
| cardKeys | 33745 | 1 | — | 0490-tools-2.js |
| cardHow | 33750 | 7 | — | 0490-tools-2.js |
| lsE | 33758 | 1 | — | 0490-tools-2.js |
| lsS | 33759 | 1 | — | 0490-tools-2.js |
| lessonFill | 33770 | 10 | — | 0490-tools-2.js |
| prHow | 33781 | 1 | — | 0490-tools-2.js |
| unitSheet | 33784 | 10 | — | 0490-tools-2.js |
| newestLine | 33797 | 1 | — | 0490-tools-2.js |
| openToolId | 33798 | 1 | — | 0490-tools-2.js |
| open3dTry | 33799 | 7 | — | 0490-tools-2.js |
| needLine | 33806 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33807 | 36 | — | 0490-tools-2.js |
| openAppCard | 33843 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33862 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33867 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33875 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33887 | 8 | — | 0500-lists.js |
| openLists | 33895 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33905 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33971 | 2 | — | 0510-result-actions.js |
| copyActs | 33973 | 1 | — | 0510-result-actions.js |
| valueSheet | 33974 | 6 | — | 0510-result-actions.js |
| resultSheet | 33988 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34001 | 7 | — | 0510-result-actions.js |
| keepResult | 34015 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34188 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34393 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34430 | 11 | — | 0520-settings.js |
| fitBar | 34447 | 8 | — | 0520-settings.js |
| fitEntry | 34465 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34481 | 10 | — | 0520-settings.js |
| precisionSheet | 34492 | 14 | — | 0520-settings.js |
| cycle | 34506 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34532 | 5 | — | 0530-about.js |
| shareApp | 34538 | 6 | — | 0530-about.js |
| sendFeedback | 34546 | 9 | — | 0530-about.js |
| openAbout | 34555 | 51 | — | 0530-about.js |
| loadLicenses | 34607 | 10 | — | 0530-about.js |
| openLicenses | 34617 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34647 | 1 | — | 0540-pro.js |
| proPrompt | 34653 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34690 | 5 | — | 0540-pro.js |
| openTerms | 34698 | 1 | — | 0540-pro.js |
| cautionLine | 34704 | 4 | — | 0540-pro.js |
| joinSentences | 34709 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34714 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34726 | 1 | — | 0540-pro.js |
| PRO_LINE | 34728 | 24 | — | 0540-pro.js |
| PRO_INFO | 34753 | 32 | — | 0540-pro.js |
| proFeatures | 34789 | 7 | — | 0540-pro.js |
| proIco | 34819 | 6 | — | 0540-pro.js |
| freeFeatures | 34826 | 6 | — | 0540-pro.js |
| openPro | 34832 | 7 | — | 0540-pro.js |
| proStrip | 34843 | 18 | — | 0540-pro.js |
| fillPro | 34861 | 78 | — | 0540-pro.js |
| buyPro | 34939 | 4 | — | 0540-pro.js |
| restorePro | 34943 | 5 | — | 0540-pro.js |
| proChanged | 34949 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34965 | 30 | — | 0550-export.js |
| plainNumber | 35000 | 4 | — | 0550-export.js |
| clearHistImport | 35012 | 4 | histImport | 0550-export.js |
| importHistory | 35016 | 6 | histImport | 0550-export.js |
| csvContext | 35037 | 6 | — | 0550-export.js |
| readContext | 35043 | 13 | — | 0550-export.js |
| mapSnapshot | 35056 | 1 | — | 0550-export.js |
| fitFormOk | 35061 | 1 | — | 0550-export.js |
| histArith | 35067 | 28 | — | 0550-export.js |
| histValueOk | 35095 | 1 | — | 0550-export.js |
| histDec | 35103 | 1 | — | 0550-export.js |
| histKindCell | 35111 | 1 | — | 0550-export.js |
| histValueCell | 35118 | 1 | — | 0550-export.js |
| histSolFits | 35121 | 9 | — | 0550-export.js |
| histValueFits | 35133 | 21 | — | 0550-export.js |
| histToolFromFile | 35158 | 15 | — | 0550-export.js |
| histKeyExpr | 35174 | 1 | — | 0550-export.js |
| histFromComma | 35176 | 7 | — | 0550-export.js |
| histFromFile | 35187 | 6 | — | 0550-export.js |
| histExprFromFile | 35196 | 4 | — | 0550-export.js |
| histMinute | 35202 | 1 | — | 0550-export.js |
| histFileSame | 35215 | 23 | — | 0550-export.js |
| histAnswerKey | 35241 | 6 | — | 0550-export.js |
| histSameLine | 35250 | 2 | — | 0550-export.js |
| renumberRead | 35256 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35271 | 6 | — | 0550-export.js |
| parseHistoryFile | 35278 | 91 | — | 0550-export.js |
| histCsvKey | 35394 | 1 | — | 0550-export.js |
| readHistoryFile | 35403 | 85 | histPinned | 0550-export.js |
| historyFileText | 35492 | 1 | — | 0550-export.js |
| exportHistory | 35495 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35526 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35531 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35539 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35549 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35555 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35564 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35582 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35612 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35635 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35642 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35677 | 7 | — | 0570-back-pause.js |
| resetKeys | 35688 | 5 | — | 0570-back-pause.js |
| resetSheet | 35693 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35718 | 12 | — | 0570-back-pause.js |
| undoReady | 35732 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35736 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35738 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35741 | 7 | — | 0570-back-pause.js |
| resetAll | 35748 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35778 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35787 | 23 | — | 0570-back-pause.js |
| defsOf | 35810 | 1 | — | 0570-back-pause.js |
| namesGone | 35812 | 10 | — | 0570-back-pause.js |
| putBackLater | 35825 | 7 | — | 0570-back-pause.js |
| lostSheet | 35834 | 10 | — | 0570-back-pause.js |
| resetUndo | 35844 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35905 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35914 | 4 | — | 0570-back-pause.js |
| plainObj | 35918 | 1 | — | 0570-back-pause.js |
| keptInner | 35920 | 1 | — | 0570-back-pause.js |
| nameOk | 35922 | 1 | — | 0570-back-pause.js |
| textOk | 35923 | 1 | — | 0570-back-pause.js |
| defVarOk | 35924 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35925 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35928 | 2 | — | 0570-back-pause.js |
| backupValue | 35931 | 57 | — | 0570-back-pause.js |
| backupCheck | 35991 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36040 | 4 | — | 0570-back-pause.js |
| utf8Size | 36065 | 10 | — | 0570-back-pause.js |
| megabytes | 36075 | 1 | — | 0570-back-pause.js |
| groupedInt | 36076 | 1 | — | 0570-back-pause.js |
| backupOver | 36078 | 35 | — | 0570-back-pause.js |
| backupData | 36114 | 24 | — | 0570-back-pause.js |
| backupExport | 36138 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36175 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36189 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36207 | 13 | — | 0570-back-pause.js |
| backupArrived | 36221 | 7 | — | 0570-back-pause.js |
| backupSheet | 36229 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36259 | 1 | — | 0570-back-pause.js |
| defineEach | 36261 | 12 | — | 0570-back-pause.js |
| backupApply | 36273 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36324 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36325 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36358 | 3 | — | 0580-boot.js |
| activeSkin | 36361 | 1 | — | 0580-boot.js |
| skinFace | 36363 | 6 | — | 0580-boot.js |
| openSettingAt | 36370 | 8 | — | 0580-boot.js |
| openThemes | 36379 | 5 | — | 0580-boot.js |
| closeSkinTip | 36389 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36390 | 21 | skinTip | 0580-boot.js |
| tellBars | 36414 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36424 | 7 | — | 0580-boot.js |
| addKeyHint | 36432 | 4 | — | 0580-boot.js |
| syncKeyHints | 36436 | 6 | — | 0580-boot.js |
| fitKeyHints | 36444 | 13 | — | 0580-boot.js |
| applyTheme | 36458 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36489 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36513 | 20 | — | 0580-boot.js |
| chooseLanguage | 36536 | 5 | — | 0580-boot.js |
| langAutoLabel | 36542 | 5 | — | 0580-boot.js |
| langAutoNote | 36547 | 1 | — | 0580-boot.js |
| setLanguage | 36548 | 25 | — | 0580-boot.js |
| boot | 36597 | 28 | — | 0580-boot.js |
| startupMark | 36630 | 8 | — | 0580-boot.js |
| startEngine | 36638 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |

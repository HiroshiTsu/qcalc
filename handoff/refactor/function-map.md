# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,204、ページの関数の一番上の関数 1,544、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21919 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29476 | 700 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28585 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23292 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21663 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4856 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26445 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24709 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15519 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 32864 | 202 | settings | 0520-settings.js |
| liquidPaint | 20749 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 23929 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8420 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 31144 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19743 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12762 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 18082 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15742 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18839 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20541 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30176 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28191 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25014 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 30902 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16305 | 141 | volume (3D graph) | 0260-volume.js |
| applyHistEdit | 10626 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| buildRevolution | 15266 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15022 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13398 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20215 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10774 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1333 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2323 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26675 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1231 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10153 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1340 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1829 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2064 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25186 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7577 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2288 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25293 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28464 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1337 | 45 | 2 | keepLine, releaseKept |
| histSel | 1313 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1342 | 7 | 2 | liveCell, liveCellOff |
| page | 1624 | 7 | 2 | setPage, settingsChanged |
| sugData | 11651 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 34832 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1313 | 4 | 2 | closeNews, showNews |
| fromBand | 1343 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4833 | 3 | 2 | commit, commitWork |
| stopping | 4833 | 3 | 2 | commit, commitWork |
| skinTip | 34897 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1313 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1342 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1413 | 2 | 2 | autoFold, foldKeys |
| refitT | 569 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 633 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1313 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1341 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4833 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11113 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11651 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11651 | 1 | 2 | keepLine, updateSuggest |
| histImport | 33649 | 1 | 2 | clearHistImport, importHistory |
| S | 601 | 79 | 1 | openSettings |
| NF | 672 | 45 | 1 | applyNumFmt |
| commaMode | 672 | 36 | 1 | applyNumFmt |
| engineReady | 2888 | 11 | 1 | startEngine |
| ansNos | 1248 | 8 | 1 | setAnsNos |
| PRO | 824 | 6 | 1 | proChanged |
| keysFolded | 1873 | 6 | 1 | foldKeys |
| dualKeys | 1829 | 5 | 1 | applyDualKeys |
| histTouching | 1356 | 4 | 1 | histTouchEnd |
| rpnKeys | 1782 | 4 | 1 | buildKeypad |
| digitsSeen | 25895 | 4 | 1 | digitsMark |
| histReveal | 1346 | 3 | 1 | revealHistLine |
| pinch | 1473 | 3 | 1 | bindPinch |
| olderJob | 7577 | 3 | 1 | renderHistory |
| engineName | 33165 | 3 | 1 | startEngine |
| toastTimer | 289 | 2 | 1 | toast |
| ansFromPage | 458 | 2 | 1 | setAnsFromPage |
| memory | 1315 | 2 | 1 | memOp |
| liveRes | 1341 | 2 | 1 | showPreview |
| progEl | 2001 | 2 | 1 | progBand |
| previewTimer | 2888 | 2 | 1 | exprChanged |
| busyTimer | 4833 | 2 | 1 | commitWork |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 274 | 1 | — | 0020-helpers.js |
| trf | 277 | 1 | — | 0020-helpers.js |
| debounce | 282 | 1 | — | 0020-helpers.js |
| vibrate | 283 | 1 | — | 0020-helpers.js |
| own | 287 | 1 | — | 0020-helpers.js |
| toast | 292 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 305 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 310 | 4 | — | 0020-helpers.js |
| copyText | 316 | 4 | — | 0020-helpers.js |
| openUrl | 320 | 4 | — | 0020-helpers.js |
| manualLang | 334 | 1 | — | 0020-helpers.js |
| manualUrl | 335 | 1 | — | 0020-helpers.js |
| manualPdf | 336 | 1 | — | 0020-helpers.js |
| loadManual | 337 | 11 | — | 0020-helpers.js |
| openManualWeb | 349 | 4 | — | 0020-helpers.js |
| openManual | 354 | 13 | — | 0020-helpers.js |
| renderManual | 367 | 32 | — | 0020-helpers.js |
| manualGo | 399 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 464 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 547 | 1 | — | 0040-settings.js |
| clampText | 548 | 1 | — | 0040-settings.js |
| textFactor | 549 | 1 | — | 0040-settings.js |
| textScale | 550 | 1 | — | 0040-settings.js |
| histScale | 551 | 1 | — | 0040-settings.js |
| wrapMode | 559 | 1 | — | 0040-settings.js |
| wrapChars | 560 | 1 | — | 0040-settings.js |
| applyWrap | 561 | 5 | — | 0040-settings.js |
| applyTextSize | 570 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 586 | 5 | refitT | 0040-settings.js |
| setTextFactor | 593 | 8 | — | 0040-settings.js |
| saveSettings | 634 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 654 | 4 | — | 0050-number-format.js |
| localeFormat | 661 | 11 | — | 0050-number-format.js |
| groupLike | 679 | 14 | — | 0050-number-format.js |
| applyNumFmt | 694 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 713 | 13 | — | 0050-number-format.js |
| isDigit | 726 | 1 | — | 0050-number-format.js |
| ungroupDots | 732 | 4 | — | 0050-number-format.js |
| toInternal | 736 | 10 | — | 0050-number-format.js |
| toDisplay | 747 | 8 | — | 0050-number-format.js |
| mathSource | 758 | 13 | — | 0050-number-format.js |
| commaMath | 772 | 17 | — | 0050-number-format.js |
| decSign | 790 | 1 | — | 0050-number-format.js |
| formatProblem | 792 | 20 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 825 | 8 | — | 0060-pro.js |
| proOffered | 833 | 1 | — | 0060-pro.js |
| hasPro | 834 | 1 | — | 0060-pro.js |
| proGate | 905 | 6 | — | 0060-pro.js |
| maxPrecision | 911 | 1 | — | 0060-pro.js |
| try3dLeft | 921 | 4 | — | 0060-pro.js |
| can3d | 925 | 1 | — | 0060-pro.js |
| may3d | 927 | 1 | — | 0060-pro.js |
| open3dOk | 929 | 6 | — | 0060-pro.js |
| startTry3d | 935 | 6 | — | 0060-pro.js |
| endTry3d | 942 | 7 | — | 0060-pro.js |
| showTry3d | 949 | 1 | — | 0060-pro.js |
| trycadLeft | 954 | 1 | — | 0060-pro.js |
| trycadMark | 958 | 1 | — | 0060-pro.js |
| trycadWasOn | 959 | 1 | — | 0060-pro.js |
| cadOk | 960 | 12 | — | 0060-pro.js |
| endTrycad | 972 | 6 | — | 0060-pro.js |
| left3d | 980 | 6 | — | 0060-pro.js |
| reviewApi | 1010 | 4 | — | 0060-pro.js |
| reviewRec | 1014 | 1 | — | 0060-pro.js |
| installTime | 1022 | 6 | — | 0060-pro.js |
| reviewWhy | 1029 | 17 | — | 0060-pro.js |
| reviewMoment | 1047 | 6 | — | 0060-pro.js |
| askReview | 1053 | 6 | — | 0060-pro.js |
| reviewNote | 1059 | 1 | — | 0060-pro.js |
| noteUse | 1065 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1070 | 8 | — | 0060-pro.js |
| reviewDone | 1079 | 7 | — | 0060-pro.js |
| decimalsOnly | 1093 | 1 | — | 0060-pro.js |
| optsFor | 1094 | 4 | — | 0060-pro.js |
| addNotes | 1101 | 4 | — | 0060-pro.js |
| exactBeside | 1108 | 4 | — | 0060-pro.js |
| plainerForms | 1112 | 16 | — | 0060-pro.js |
| engineOpts | 1128 | 7 | — | 0060-pro.js |
| timeLimit | 1138 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1156 | 14 | — | 0070-history.js |
| histLineCheck | 1196 | 16 | — | 0070-history.js |
| validAnsNo | 1212 | 1 | — | 0070-history.js |
| histNoOf | 1230 | 1 | — | 0070-history.js |
| numberLines | 1233 | 6 | histNo | 0070-history.js |
| ansSkip | 1247 | 1 | — | 0070-history.js |
| setAnsNos | 1256 | 4 | ansNos | 0070-history.js |
| ansOf | 1262 | 13 | — | 0070-history.js |
| ansFollowHistory | 1277 | 12 | — | 0070-history.js |
| ansNowIndex | 1290 | 6 | — | 0070-history.js |
| saveHistoryNow | 1303 | 1 | — | 0070-history.js |
| trimHistory | 1306 | 6 | — | 0070-history.js |
| clip | 1318 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1367 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1373 | 1 | — | 0080-elements-1.js |
| histUser | 1374 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1375 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1401 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1416 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1427 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1449 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1455 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1474 | 1 | — | 0080-elements-1.js |
| pinchApply | 1477 | 9 | — | 0080-elements-1.js |
| freezeLong | 1490 | 9 | — | 0080-elements-1.js |
| thawLong | 1499 | 1 | — | 0080-elements-1.js |
| bindPinch | 1500 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1610 | 1 | — | 0080-elements-1.js |
| makeKey | 1649 | 44 | — | 0080-elements-1.js |
| bindPress | 1696 | 26 | — | 0080-elements-1.js |
| openVarPop | 1725 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1739 | 1 | — | 0080-elements-1.js |
| symPage | 1743 | 22 | — | 0080-elements-1.js |
| symFields | 1766 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1783 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1831 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 1854 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 1855 | 12 | — | 0080-elements-1.js |
| foldKeys | 1874 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 1890 | 35 | — | 0080-elements-1.js |
| setPage | 1925 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 1938 | 13 | — | 0080-elements-1.js |
| updateToolbar | 1951 | 9 | — | 0080-elements-1.js |
| progOn | 1971 | 1 | — | 0080-elements-1.js |
| progDigitOk | 1972 | 4 | — | 0080-elements-1.js |
| progType | 1977 | 7 | — | 0080-elements-1.js |
| progInt | 1985 | 5 | — | 0080-elements-1.js |
| progParts | 1990 | 11 | — | 0080-elements-1.js |
| progBand | 2002 | 10 | progEl | 0080-elements-1.js |
| progSave | 2012 | 1 | — | 0080-elements-1.js |
| rpnClean | 2028 | 9 | — | 0080-elements-1.js |
| rpnItem | 2038 | 8 | — | 0080-elements-1.js |
| rpnLine | 2047 | 1 | — | 0080-elements-1.js |
| rpnFill | 2049 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2056 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2063 | 1 | — | 0080-elements-1.js |
| rpnSave | 2065 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2066 | 1 | — | 0080-elements-1.js |
| rpnKey | 2070 | 7 | — | 0080-elements-1.js |
| rpnArg | 2080 | 14 | — | 0080-elements-1.js |
| rpnWork | 2097 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2107 | 1 | — | 0080-elements-1.js |
| rpnTake | 2108 | 15 | — | 0080-elements-1.js |
| rpnOp | 2123 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2148 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2159 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2170 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2176 | 7 | — | 0080-elements-1.js |
| rpnShown | 2187 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2200 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2231 | 6 | — | 0080-elements-1.js |
| progRefresh | 2238 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2243 | 37 | progSeq | 0080-elements-1.js |
| offerUndo | 2289 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2294 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2312 | 8 | — | 0080-elements-1.js |
| tgt | 2324 | 1 | — | 0080-elements-1.js |
| targetChanged | 2325 | 1 | — | 0080-elements-1.js |
| boxSelected | 2327 | 1 | — | 0080-elements-1.js |
| insert | 2328 | 32 | — | 0080-elements-1.js |
| naturalKey | 2365 | 17 | — | 0080-elements-1.js |
| naturalMove | 2384 | 11 | — | 0080-elements-1.js |
| mlOn | 2402 | 1 | — | 0080-elements-1.js |
| mlLoad | 2403 | 10 | — | 0080-elements-1.js |
| mlSetup | 2414 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2443 | 1 | — | 0080-elements-1.js |
| mlFromField | 2446 | 12 | — | 0080-elements-1.js |
| mlChanged | 2459 | 12 | — | 0080-elements-1.js |
| mlTidy | 2474 | 5 | — | 0080-elements-1.js |
| mlWords | 2480 | 5 | — | 0080-elements-1.js |
| mlTeX | 2490 | 15 | — | 0080-elements-1.js |
| mlInsert | 2506 | 11 | — | 0080-elements-1.js |
| mlAction | 2518 | 9 | — | 0080-elements-1.js |
| action | 2527 | 88 | — | 0080-elements-1.js |
| toggleKeyboard | 2616 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2734 | 14 | — | 0080-elements-1.js |
| autosize | 2748 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2770 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2777 | 15 | — | 0080-elements-1.js |
| revealX | 2792 | 15 | — | 0080-elements-1.js |
| focusExpr | 2807 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 2825 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 2857 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2873 | 5 | — | 0090-elements-2.js |
| normalizeField | 2878 | 7 | — | 0090-elements-2.js |
| noteField | 2895 | 9 | — | 0090-elements-2.js |
| stepField | 2904 | 13 | — | 0090-elements-2.js |
| syncTyping | 2919 | 1 | — | 0090-elements-2.js |
| exprChanged | 2920 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 2941 | 1 | — | 0090-elements-2.js |
| updateMathView | 2945 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 2975 | 8 | — | 0090-elements-2.js |
| mathMarks | 2986 | 9 | — | 0090-elements-2.js |
| naturalSource | 2998 | 8 | — | 0090-elements-2.js |
| revealAt | 3006 | 10 | — | 0090-elements-2.js |
| revealIn | 3017 | 5 | — | 0090-elements-2.js |
| inputNotes | 3051 | 72 | — | 0090-elements-2.js |
| withNotes | 3124 | 10 | — | 0090-elements-2.js |
| previewFor | 3136 | 25 | — | 0090-elements-2.js |
| runPreview | 3161 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3198 | 16 | — | 0090-elements-2.js |
| shownText | 3215 | 6 | — | 0090-elements-2.js |
| displayResult | 3221 | 6 | — | 0090-elements-2.js |
| copyResultText | 3229 | 5 | — | 0090-elements-2.js |
| latexOf | 3237 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3271 | 20 | — | 0090-elements-2.js |
| ungroupText | 3293 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3299 | 4 | — | 0090-elements-2.js |
| resultText | 3303 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3314 | 40 | — | 0090-elements-2.js |
| supText | 3367 | 1 | — | 0090-elements-2.js |
| topApprox | 3369 | 13 | — | 0090-elements-2.js |
| resultLines | 3383 | 7 | — | 0090-elements-2.js |
| hasUnits | 3391 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3396 | 7 | — | 0090-elements-2.js |
| numberNodes | 3406 | 41 | — | 0090-elements-2.js |
| plainInto | 3448 | 13 | — | 0090-elements-2.js |
| groupText | 3467 | 14 | — | 0090-elements-2.js |
| mathWords | 3485 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3549 | 8 | — | 0090-elements-2.js |
| mjLoad | 3563 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3583 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3620 | 7 | — | 0090-elements-2.js |
| showResult | 3627 | 20 | — | 0090-elements-2.js |
| fitLines | 3649 | 27 | — | 0090-elements-2.js |
| mathResult | 3682 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3822 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3823 | 6 | — | 0090-elements-2.js |
| endsOpen | 3830 | 1 | — | 0090-elements-2.js |
| localMessage | 3831 | 13 | — | 0090-elements-2.js |
| sayable | 3852 | 1 | — | 0090-elements-2.js |
| POLE | 3853 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3854 | 1 | — | 0090-elements-2.js |
| typedCall | 3856 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3867 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3880 | 1 | — | 0100-giac-1.js |
| casKind | 3881 | 15 | — | 0100-giac-1.js |
| casRuleForm | 3900 | 11 | — | 0100-giac-1.js |
| casUnsolved | 3912 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 3922 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 3932 | 10 | — | 0100-giac-1.js |
| casHint | 3944 | 13 | — | 0100-giac-1.js |
| casLoad | 3960 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 3964 | 9 | — | 0100-giac-1.js |
| casFailText | 3975 | 1 | — | 0100-giac-1.js |
| casPlain | 3982 | 1 | — | 0100-giac-1.js |
| casShownPlain | 3983 | 1 | — | 0100-giac-1.js |
| casPlainReply | 3988 | 6 | — | 0100-giac-1.js |
| casSame | 3995 | 5 | — | 0100-giac-1.js |
| casNum | 4016 | 6 | — | 0100-giac-1.js |
| casClose | 4024 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4029 | 1 | — | 0100-giac-1.js |
| listOf | 4030 | 1 | — | 0100-giac-1.js |
| casCheck | 4031 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4139 | 5 | — | 0100-giac-1.js |
| casDefinite | 4149 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4201 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4233 | 23 | — | 0100-giac-1.js |
| topSplit | 4257 | 9 | — | 0100-giac-1.js |
| casAngled | 4272 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4278 | 12 | — | 0100-giac-1.js |
| casTry | 4290 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4425 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4444 | 65 | — | 0100-giac-1.js |
| topArgs | 4510 | 10 | — | 0100-giac-1.js |
| engineForm | 4524 | 77 | — | 0100-giac-1.js |
| exactAgain | 4612 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4623 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4660 | 15 | — | 0100-giac-1.js |
| quantityName | 4675 | 1 | — | 0100-giac-1.js |
| dimText | 4677 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4689 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4694 | 25 | — | 0100-giac-1.js |
| showPreview | 4727 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4739 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4740 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4741 | 36 | — | 0100-giac-1.js |
| inchHint | 4780 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4791 | 1 | — | 0100-giac-1.js |
| symbolNote | 4794 | 20 | — | 0100-giac-1.js |
| inchNote | 4814 | 11 | — | 0100-giac-1.js |
| cutMessage | 4826 | 6 | — | 0100-giac-1.js |
| commit | 4844 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4856 | 250 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5121 | 1 | — | 0100-giac-1.js |
| keptStale | 5122 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5124 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5128 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5135 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5179 | 19 | — | 0100-giac-1.js |
| releaseKept | 5200 | 31 | kept | 0100-giac-1.js |
| keptCut | 5236 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5284 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5307 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5317 | 16 | — | 0100-giac-1.js |
| definitionMade | 5333 | 27 | — | 0100-giac-1.js |
| setInput | 5360 | 8 | — | 0100-giac-1.js |
| ansResolved | 5374 | 13 | — | 0110-giac-2.js |
| ansAgain | 5392 | 22 | ansLater | 0110-giac-2.js |
| announce | 5437 | 7 | — | 0110-giac-2.js |
| formBoxes | 5470 | 1 | — | 0110-giac-2.js |
| cfRow | 5472 | 1 | — | 0110-giac-2.js |
| cfCol | 5473 | 1 | — | 0110-giac-2.js |
| cfOp | 5474 | 1 | — | 0110-giac-2.js |
| cfBig | 5475 | 1 | — | 0110-giac-2.js |
| cfT | 5476 | 1 | — | 0110-giac-2.js |
| cfLbl | 5477 | 1 | — | 0110-giac-2.js |
| textWidth | 5577 | 1 | — | 0110-giac-2.js |
| cfTeX | 5579 | 1 | — | 0110-giac-2.js |
| renderTeX | 5580 | 4 | — | 0110-giac-2.js |
| scanBox | 5588 | 11 | — | 0110-giac-2.js |
| boxText | 5600 | 5 | — | 0110-giac-2.js |
| isName | 5605 | 1 | — | 0110-giac-2.js |
| asUnknown | 5608 | 5 | — | 0110-giac-2.js |
| formUnknown | 5616 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5618 | 9 | — | 0110-giac-2.js |
| formVar | 5628 | 5 | — | 0110-giac-2.js |
| formValue | 5633 | 10 | — | 0110-giac-2.js |
| eqNames | 5644 | 4 | — | 0110-giac-2.js |
| countEq | 5648 | 1 | — | 0110-giac-2.js |
| formProblems | 5650 | 36 | — | 0110-giac-2.js |
| formMissing | 5687 | 9 | — | 0110-giac-2.js |
| openForm | 5697 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5818 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5880 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5904 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 5954 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 5958 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 5993 | 7 | — | 0110-giac-2.js |
| showCellPos | 6000 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6005 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6033 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6043 | 1 | — | 0110-giac-2.js |
| buildEquations | 6044 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6078 | 2 | — | 0110-giac-2.js |
| removeEquation | 6080 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6091 | 6 | — | 0110-giac-2.js |
| eqSide | 6098 | 5 | — | 0110-giac-2.js |
| solveExpr | 6103 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6117 | 4 | — | 0110-giac-2.js |
| closeForm | 6121 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6133 | 4 | — | 0110-giac-2.js |
| focusBox | 6140 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6149 | 11 | — | 0110-giac-2.js |
| formEnter | 6163 | 17 | — | 0110-giac-2.js |
| formChanged | 6180 | 63 | — | 0110-giac-2.js |
| revealResult | 6247 | 14 | — | 0110-giac-2.js |
| formInsert | 6262 | 17 | — | 0110-giac-2.js |
| formCalculate | 6279 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6304 | 8 | — | 0110-giac-2.js |
| formRestore | 6312 | 8 | — | 0110-giac-2.js |
| formRemember | 6321 | 19 | — | 0110-giac-2.js |
| keepDraft | 6343 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6348 | 5 | — | 0110-giac-2.js |
| formStep | 6354 | 14 | — | 0110-giac-2.js |
| formClear | 6368 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6379 | 23 | — | 0110-giac-2.js |
| matrixCells | 6403 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6413 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6426 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6443 | 7 | — | 0110-giac-2.js |
| pasteValue | 6452 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6460 | 10 | — | 0110-giac-2.js |
| pastedValues | 6471 | 11 | — | 0110-giac-2.js |
| pasteText | 6484 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6490 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6557 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6566 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6595 | 27 | — | 0110-giac-2.js |
| parseBlock | 6622 | 17 | — | 0110-giac-2.js |
| formPaste | 6639 | 42 | — | 0110-giac-2.js |
| splitTop | 6683 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6694 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6737 | 8 | — | 0110-giac-2.js |
| hasX | 6751 | 1 | — | 0110-giac-2.js |
| hasVar | 6752 | 1 | — | 0110-giac-2.js |
| r6 | 6753 | 1 | — | 0110-giac-2.js |
| eqVars | 6754 | 4 | — | 0110-giac-2.js |
| formGraphable | 6758 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6778 | 11 | — | 0110-giac-2.js |
| around | 6789 | 1 | — | 0110-giac-2.js |
| pairText | 6790 | 1 | — | 0110-giac-2.js |
| formGraph | 6791 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6875 | 11 | — | 0120-giac-3.js |
| plotSystem | 6887 | 15 | — | 0120-giac-3.js |
| matrixRows | 6913 | 15 | — | 0120-giac-3.js |
| graphRoute | 6928 | 32 | — | 0120-giac-3.js |
| graphOf | 6960 | 23 | — | 0120-giac-3.js |
| graphLabel | 6984 | 2 | — | 0120-giac-3.js |
| plottable | 6991 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7000 | 1 | — | 0120-giac-3.js |
| beforeClose | 7002 | 4 | — | 0120-giac-3.js |
| selectBox | 7008 | 17 | — | 0120-giac-3.js |
| firstPart | 7027 | 5 | — | 0120-giac-3.js |
| referenceParts | 7043 | 5 | — | 0120-giac-3.js |
| referenceText | 7048 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7049 | 1 | — | 0120-giac-3.js |
| lineRefs | 7050 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7051 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7073 | 18 | — | 0120-giac-3.js |
| insertText | 7094 | 7 | — | 0120-giac-3.js |
| wrapValue | 7101 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7115 | 7 | — | 0120-giac-3.js |
| roundHowText | 7123 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7129 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7154 | 4 | — | 0120-giac-3.js |
| halfUlp | 7159 | 5 | — | 0120-giac-3.js |
| applyUnc | 7166 | 10 | — | 0120-giac-3.js |
| settlePM | 7180 | 1 | — | 0120-giac-3.js |
| settleUnc | 7185 | 21 | — | 0120-giac-3.js |
| pmRight | 7224 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7225 | 1 | — | 0120-giac-3.js |
| lossKind | 7226 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7241 | 1 | — | 0120-giac-3.js |
| lossFound | 7244 | 17 | — | 0120-giac-3.js |
| settleLoss | 7263 | 31 | — | 0120-giac-3.js |
| lossPreview | 7296 | 6 | — | 0120-giac-3.js |
| decParts | 7304 | 6 | — | 0120-giac-3.js |
| sigDigits | 7311 | 1 | — | 0120-giac-3.js |
| roundSig | 7313 | 12 | — | 0120-giac-3.js |
| decAgree | 7326 | 7 | — | 0120-giac-3.js |
| curPrecision | 7334 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7338 | 1 | — | 0120-giac-3.js |
| ansBack | 7354 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7373 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7376 | 1 | — | 0120-giac-3.js |
| bigTried | 7377 | 1 | — | 0120-giac-3.js |
| hpGet | 7378 | 1 | — | 0120-giac-3.js |
| selUnc | 7382 | 5 | — | 0120-giac-3.js |
| lineUsable | 7388 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7390 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7394 | 5 | — | 0120-giac-3.js |
| refApprox | 7400 | 10 | — | 0120-giac-3.js |
| refineRefs | 7414 | 23 | — | 0120-giac-3.js |
| lineAgain | 7440 | 1 | — | 0120-giac-3.js |
| bigExact | 7441 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7483 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7495 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7501 | 4 | — | 0120-giac-3.js |
| insertResult | 7506 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7544 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7553 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7555 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7561 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7562 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7570 | 1 | — | 0120-giac-3.js |
| renderHistory | 7578 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7617 | 4 | — | 0120-giac-3.js |
| drawOlder | 7621 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7636 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7640 | 12 | — | 0120-giac-3.js |
| historyItem | 7653 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7716 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7742 | 16 | — | 0120-giac-3.js |
| oneItems | 7763 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7764 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7765 | 11 | — | 0120-giac-3.js |
| oneLines | 7776 | 14 | — | 0120-giac-3.js |
| edgeFade | 7792 | 6 | — | 0120-giac-3.js |
| fadeSel | 7802 | 1 | — | 0120-giac-3.js |
| fadesIn | 7803 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7816 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7825 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7851 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7902 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7903 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7911 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 7945 | 89 | — | 0120-giac-3.js |
| functionOfX | 8037 | 8 | — | 0120-giac-3.js |
| outerParens | 8046 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8065 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8124 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8134 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8144 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8157 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8161 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8173 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8184 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8187 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8207 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8213 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8214 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8221 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8248 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8268 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8378 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8420 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8609 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8674 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8706 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8726 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9838 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9850 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9873 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9876 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9880 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9897 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9898 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9910 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9921 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 9983 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10022 | 114 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 10137 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10179 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10186 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10187 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10200 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10201 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10202 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10208 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10234 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10242 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10308 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10350 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10359 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10368 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10377 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10387 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10401 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10417 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10422 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10434 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10435 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10436 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10437 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10441 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10444 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10455 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10456 | 11 | — | 0150-a-line-of-the.js |
| editRefs | 10471 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10485 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10486 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10488 | 30 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10523 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10539 | 12 | — | 0150-a-line-of-the.js |
| isAnsNow | 10554 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10555 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10566 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10579 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10613 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10626 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10766 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10775 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10792 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10801 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10822 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10828 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10849 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10855 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10865 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10880 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10912 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10917 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 10956 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 10975 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11019 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11086 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11094 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11114 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11119 | 14 | — | 0160-examples.js |
| runStarter | 11133 | 6 | nextOpts | 0160-examples.js |
| useExample | 11281 | 5 | — | 0160-examples.js |
| openExamples | 11286 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11320 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11355 | 7 | — | 0170-catalogs.js |
| catName | 11399 | 1 | — | 0170-catalogs.js |
| openCatalog | 11518 | 73 | — | 0170-catalogs.js |
| catalogRow | 11591 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11624 | 11 | — | 0170-catalogs.js |
| useItem | 11635 | 5 | — | 0170-catalogs.js |
| unitText | 11677 | 5 | — | 0170-catalogs.js |
| loadSugData | 11682 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11689 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11717 | 11 | — | 0170-catalogs.js |
| lookupUnit | 11728 | 15 | — | 0170-catalogs.js |
| unitsIn | 11745 | 14 | — | 0170-catalogs.js |
| unitNote | 11759 | 1 | — | 0170-catalogs.js |
| conversionChips | 11761 | 13 | — | 0170-catalogs.js |
| nameChips | 11776 | 40 | — | 0170-catalogs.js |
| unitCategory | 11817 | 4 | — | 0170-catalogs.js |
| showSuggest | 11821 | 11 | — | 0170-catalogs.js |
| applySuggest | 11833 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 11854 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11894 | 62 | — | 0170-catalogs.js |
| argContext | 11961 | 18 | — | 0170-catalogs.js |
| updateArgHint | 11979 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12014 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12042 | 1 | — | 0180-plot.js |
| topParts | 12044 | 12 | — | 0180-plot.js |
| topEquals | 12057 | 9 | — | 0180-plot.js |
| lineItems | 12069 | 28 | — | 0180-plot.js |
| equal2dKey | 12101 | 1 | — | 0180-plot.js |
| equal2dFor | 12102 | 9 | — | 0180-plot.js |
| plotItems | 12111 | 7 | — | 0180-plot.js |
| boxKind | 12119 | 1 | — | 0180-plot.js |
| tRange | 12121 | 1 | — | 0180-plot.js |
| sampleCurve | 12123 | 27 | — | 0180-plot.js |
| marchCells | 12152 | 48 | — | 0180-plot.js |
| gridAxis | 12200 | 1 | — | 0180-plot.js |
| computeImplicit | 12202 | 45 | — | 0180-plot.js |
| implicitWindow | 12248 | 8 | — | 0180-plot.js |
| shownExpr | 12259 | 1 | — | 0180-plot.js |
| setItems | 12260 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12297 | 1 | — | 0190-sliders.js |
| sliderLetters | 12299 | 13 | — | 0190-sliders.js |
| withSliders | 12313 | 4 | — | 0190-sliders.js |
| sliderOf | 12320 | 9 | — | 0190-sliders.js |
| sliderSet | 12329 | 5 | — | 0190-sliders.js |
| sliderNum | 12335 | 5 | — | 0190-sliders.js |
| sliderValues | 12340 | 5 | — | 0190-sliders.js |
| sliderShown | 12345 | 1 | — | 0190-sliders.js |
| sliderBox | 12348 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12474 | 22 | — | 0190-sliders.js |
| sliderGif | 12498 | 39 | — | 0190-sliders.js |
| frameWithBand | 12538 | 12 | — | 0190-sliders.js |
| closedCurve | 12552 | 6 | — | 0190-sliders.js |
| selfCrossings | 12564 | 35 | — | 0190-sliders.js |
| crossesItself | 12599 | 38 | — | 0190-sliders.js |
| overlapShare | 12640 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12676 | 1 | — | 0190-sliders.js |
| curveValue | 12677 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12691 | 23 | — | 0190-sliders.js |
| computeCurves | 12714 | 9 | — | 0190-sliders.js |
| curvesBox | 12724 | 8 | — | 0190-sliders.js |
| drawCurves | 12732 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12752 | 10 | — | 0190-sliders.js |
| openPlot | 12762 | 174 | — | 0190-sliders.js |
| openPlotWith | 12944 | 30 | — | 0190-sliders.js |
| askEngine | 12980 | 4 | — | 0190-sliders.js |
| numValue | 12988 | 4 | — | 0190-sliders.js |
| exactText | 12993 | 4 | — | 0190-sliders.js |
| applyPending | 12998 | 35 | — | 0190-sliders.js |
| compute | 13033 | 84 | — | 0190-sliders.js |
| autoView | 13117 | 50 | — | 0190-sliders.js |
| ctlRoom | 13168 | 4 | — | 0190-sliders.js |
| withoutRoom | 13173 | 5 | — | 0190-sliders.js |
| gifRoom | 13179 | 5 | — | 0190-sliders.js |
| niceStep | 13184 | 6 | — | 0190-sliders.js |
| engineNum | 13191 | 3 | — | 0190-sliders.js |
| fmt | 13195 | 7 | — | 0190-sliders.js |
| gridValues | 13204 | 8 | — | 0190-sliders.js |
| viewOk | 13213 | 4 | — | 0190-sliders.js |
| draw | 13217 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13328 | 27 | — | 0190-sliders.js |
| shortValue | 13357 | 10 | — | 0190-sliders.js |
| zoom | 13367 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13398 | 134 | — | 0190-sliders.js |
| showPoint | 13532 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13558 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13604 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13605 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13610 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13626 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13630 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13631 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13646 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13672 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13679 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13694 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13735 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13739 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13740 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13742 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13751 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13762 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13773 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13784 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13808 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13821 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13842 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13849 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13856 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13875 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13893 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13895 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13908 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13935 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13937 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13942 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 13955 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 13963 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 13965 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 13984 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14007 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14013 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14020 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14039 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14065 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14077 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14090 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14097 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14098 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14100 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14101 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14107 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14124 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14151 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14218 | 56 | — | 0230-area.js |
| syncAreaBox | 14275 | 8 | — | 0230-area.js |
| setAreaOpen | 14285 | 11 | — | 0230-area.js |
| revToggled | 14298 | 11 | — | 0230-area.js |
| revFailed | 14317 | 6 | — | 0230-area.js |
| revLit | 14323 | 1 | — | 0230-area.js |
| revTo3d | 14324 | 25 | — | 0230-area.js |
| revHint | 14351 | 5 | — | 0230-area.js |
| revReady | 14358 | 7 | — | 0230-area.js |
| buildShapes | 14369 | 27 | — | 0230-area.js |
| buildShapes2d | 14396 | 1 | — | 0230-area.js |
| drawShape2d | 14399 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14410 | 19 | — | 0230-area.js |
| areaG | 14429 | 1 | — | 0230-area.js |
| areaTyped | 14433 | 1 | — | 0230-area.js |
| areaPairChanged | 14434 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14501 | 16 | — | 0230-area.js |
| findCrossings | 14519 | 32 | — | 0230-area.js |
| niceNumber | 14553 | 14 | — | 0230-area.js |
| short | 14567 | 1 | — | 0230-area.js |
| numberPart | 14569 | 4 | — | 0230-area.js |
| splitRoots | 14574 | 8 | — | 0230-area.js |
| computeArea | 14585 | 9 | — | 0230-area.js |
| areaKey | 14595 | 4 | — | 0230-area.js |
| showAreaMode | 14599 | 7 | — | 0230-area.js |
| setAreaMode | 14606 | 11 | — | 0230-area.js |
| revealArea | 14618 | 9 | — | 0230-area.js |
| computeAreaOnly | 14628 | 72 | — | 0230-area.js |
| numberPartVec | 14700 | 1 | — | 0230-area.js |
| seriesY | 14703 | 11 | — | 0230-area.js |
| drawArea | 14714 | 88 | — | 0230-area.js |
| fmtK | 14803 | 5 | — | 0230-area.js |
| revState | 14809 | 4 | — | 0230-area.js |
| revUndoable | 14813 | 12 | — | 0230-area.js |
| revRestore | 14825 | 7 | — | 0230-area.js |
| revOpen | 14833 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14852 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14853 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14855 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14858 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14867 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14870 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14882 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14916 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14923 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14931 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 14951 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 14961 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 14965 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15020 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15022 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15160 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15187 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15266 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15408 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15440 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15453 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15469 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15470 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15472 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15484 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15497 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15504 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15508 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15519 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15725 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15742 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15908 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15926 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15929 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 15953 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 15973 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 15980 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16005 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16018 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16084 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16197 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16232 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16245 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16274 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16296 | 1 | — | 0260-volume.js |
| shapeTo3d | 16298 | 7 | — | 0260-volume.js |
| buildVolume3d | 16305 | 141 | — | 0260-volume.js |
| volumeAuto | 16448 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16460 | 5 | — | 0260-volume.js |
| drawSphere | 16467 | 25 | — | 0260-volume.js |
| clearVolume | 16493 | 8 | — | 0260-volume.js |
| setVolumeShade | 16503 | 14 | — | 0260-volume.js |
| solidNow | 16525 | 7 | — | 0260-volume.js |
| showSolidValues | 16532 | 17 | — | 0260-volume.js |
| solidRefresh | 16550 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16555 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16562 | 30 | — | 0260-volume.js |
| volumeSetup | 16593 | 10 | — | 0260-volume.js |
| realRegion | 16613 | 9 | — | 0260-volume.js |
| findRealRegion | 16622 | 58 | — | 0260-volume.js |
| signChanges | 16681 | 9 | — | 0260-volume.js |
| polar | 16690 | 1 | — | 0260-volume.js |
| regionExpr | 16693 | 6 | — | 0260-volume.js |
| regionNumeric | 16701 | 10 | — | 0260-volume.js |
| regionDigits | 16712 | 1 | — | 0260-volume.js |
| regionExact | 16718 | 1 | — | 0260-volume.js |
| regionIntegral | 16721 | 9 | — | 0260-volume.js |
| aboutValue | 16731 | 1 | — | 0260-volume.js |
| computeVolume | 16734 | 32 | — | 0260-volume.js |
| encOffer | 16769 | 9 | — | 0260-volume.js |
| computeSurface | 16780 | 64 | — | 0260-volume.js |
| encD | 16867 | 1 | — | 0260-volume.js |
| encGrid | 16869 | 5 | — | 0260-volume.js |
| encParts | 16875 | 22 | — | 0260-volume.js |
| encEdge | 16899 | 14 | — | 0260-volume.js |
| nearSimples | 16914 | 12 | — | 0260-volume.js |
| nearSimple | 16926 | 1 | — | 0260-volume.js |
| shiftSq | 16928 | 1 | — | 0260-volume.js |
| encValues | 16930 | 1 | — | 0260-volume.js |
| encRound | 16932 | 39 | — | 0260-volume.js |
| encRect | 16973 | 33 | — | 0260-volume.js |
| encSum | 17008 | 28 | — | 0260-volume.js |
| encNumeric | 17038 | 6 | — | 0260-volume.js |
| encText | 17045 | 12 | — | 0260-volume.js |
| encExpr | 17059 | 13 | — | 0260-volume.js |
| encIntegral | 17074 | 20 | — | 0260-volume.js |
| encRegion | 17097 | 34 | — | 0260-volume.js |
| computeEnclosed | 17132 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17221 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17222 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17236 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17253 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17255 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17354 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17426 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17443 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17443 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17445 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17452 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17467 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17475 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17481 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17515 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17525 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17536 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17620 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17626 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17644 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17717 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17719 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17728 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17753 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17784 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17850 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17870 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17883 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17894 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17895 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17901 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 17951 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 17952 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 17958 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 17982 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 17991 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18022 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18029 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18032 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18039 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18057 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18061 | 13 | — | 0290-3d-plot-1.js |
| viridis | 18076 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18081 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18082 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 18257 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18270 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18320 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18328 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18344 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18378 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18396 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18397 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18404 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18410 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18422 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18427 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18442 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18461 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18482 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18532 | 10 | — | 0290-3d-plot-1.js |
| labText | 18543 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18546 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18547 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18558 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18573 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18578 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18597 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18612 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18641 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18643 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18645 | 1 | — | 0290-3d-plot-1.js |
| digits | 18647 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18657 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18661 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18668 | 29 | — | 0290-3d-plot-1.js |
| digText | 18698 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18707 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18709 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18711 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18715 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18727 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18807 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18816 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18832 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18839 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 19003 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19030 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19059 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19080 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19092 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19105 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19118 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19178 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19181 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19210 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19288 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19319 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19361 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19407 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19414 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19420 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19429 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19434 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19440 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19441 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19442 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19446 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19447 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19448 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19456 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19508 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19532 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19589 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19619 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19650 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19674 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19681 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19736 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19743 | 177 | — | 0300-3d-plot-2.js |
| matLook | 19954 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 19973 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20016 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20019 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20020 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20022 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20026 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20032 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20147 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20195 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20215 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20350 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20363 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20420 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20541 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20706 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20749 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 20949 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 20970 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 20972 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 20983 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21002 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21033 | 1 | — | 0310-3d-plot-3.js |
| pp | 21035 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21038 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21045 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21055 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21062 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21100 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21140 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21148 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21155 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21185 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21187 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21194 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21211 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21225 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21300 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21415 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21485 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21514 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21567 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21592 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21651 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21663 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21915 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21919 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22702 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22715 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22736 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22767 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 22987 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 22988 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 22990 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 22999 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23000 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23002 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23005 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23006 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23012 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23023 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23024 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23037 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23070 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23082 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23102 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23125 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23149 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23170 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23185 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23205 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23230 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23240 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23263 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23292 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23814 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23820 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23822 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 23841 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23899 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 23903 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 23909 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23917 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23929 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24129 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24132 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24135 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24136 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24137 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24163 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24170 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24182 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24191 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24211 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24234 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24240 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24244 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24263 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24301 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24345 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24379 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24381 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24382 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24388 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24390 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24402 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24415 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24427 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24438 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24457 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24470 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24492 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24499 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24511 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24516 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24561 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24589 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24604 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24641 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24709 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24918 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24943 | 14 | — | 0380-user-definitions.js |
| noteNames | 24958 | 10 | — | 0380-user-definitions.js |
| defineAgain | 24974 | 26 | — | 0380-user-definitions.js |
| renameDef | 25004 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25013 | 1 | — | 0380-user-definitions.js |
| openDefs | 25014 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25161 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25169 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25187 | 9 | — | 0390-exchange-rates.js |
| openRates | 25196 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25230 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 25237 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25248 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25258 | 17 | — | 0400-history-search-selection.js |
| openHistSelect | 25294 | 15 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25309 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25320 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25333 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25346 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25347 | 38 | selSeq | 0400-history-search-selection.js |
| answerNumber | 25388 | 12 | — | 0400-history-search-selection.js |
| valueNumber | 25401 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 25408 | 12 | — | 0400-history-search-selection.js |
| selMore | 25420 | 61 | — | 0400-history-search-selection.js |
| numbersTo | 25482 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25487 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25498 | 5 | — | 0400-history-search-selection.js |
| tableAnswer | 25503 | 10 | — | 0400-history-search-selection.js |
| tableExpr | 25516 | 5 | — | 0400-history-search-selection.js |
| copySelectedTable | 25521 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25546 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25571 | 12 | — | 0410-memory-keys.js |
| showMemory | 25583 | 4 | — | 0410-memory-keys.js |
| memOp | 25587 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25640 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25657 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25667 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25673 | 5 | — | 0420-what-is-new.js |
| closeNews | 25680 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25681 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25726 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25749 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25750 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25753 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25764 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25766 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25795 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25805 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25810 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25819 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25869 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 25871 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 25887 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 25896 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 25904 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 25921 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 25943 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 25961 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 25968 | 14 | — | 0430-display-digits-per-screen.js |
| seenExact | 25984 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 25987 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 25993 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26002 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26012 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26023 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26046 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26067 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26068 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26082 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26088 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26094 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26109 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26213 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26220 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26248 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26254 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26263 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26270 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26279 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26284 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26289 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26290 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26291 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26300 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26305 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26316 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26323 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26347 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26350 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26367 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26398 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26405 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26408 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26411 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26415 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26426 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26445 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26660 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26678 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26680 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26688 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26691 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26700 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26707 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26714 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26742 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26743 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26747 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26759 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26773 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26835 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 26868 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 26957 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 26970 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27003 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27066 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27068 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27104 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27111 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27113 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27114 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27116 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27116 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27117 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27119 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27121 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27122 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27125 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27129 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27129 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27131 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27132 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27133 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27135 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27137 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27150 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27156 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27159 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27160 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27164 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27225 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27235 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27245 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27348 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27423 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27473 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27546 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27586 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27591 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27597 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27655 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27662 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27664 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27684 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27685 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27686 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27688 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27691 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27692 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27738 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27753 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27757 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27763 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27769 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27815 | 1 | — | 0450-conversion.js |
| fuelFrom | 27816 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27819 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27838 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27840 | 5 | — | 0460-statistics-1.js |
| statNum | 27846 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27861 | 5 | — | 0460-statistics-1.js |
| statVal | 27870 | 4 | — | 0460-statistics-1.js |
| statPlain | 27881 | 16 | — | 0460-statistics-1.js |
| statTextTo | 27902 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 27914 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 27925 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 27938 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 27945 | 4 | — | 0460-statistics-1.js |
| statMedian | 27955 | 1 | — | 0460-statistics-1.js |
| statSum | 27959 | 5 | — | 0460-statistics-1.js |
| statOne | 27965 | 17 | — | 0460-statistics-1.js |
| allSame | 27985 | 1 | — | 0460-statistics-1.js |
| statLine | 27988 | 17 | — | 0460-statistics-1.js |
| statR2 | 28007 | 10 | — | 0460-statistics-1.js |
| statModels | 28018 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28137 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28147 | 14 | — | 0460-statistics-1.js |
| slipKey | 28189 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28191 | 155 | — | 0460-statistics-1.js |
| importDecode | 28361 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28378 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28399 | 7 | — | 0460-statistics-1.js |
| importParse | 28407 | 33 | — | 0460-statistics-1.js |
| importFailText | 28440 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28451 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28466 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28541 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28565 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28571 | 2 | — | 0460-statistics-1.js |
| noteWord | 28574 | 1 | — | 0460-statistics-1.js |
| noteUses | 28576 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28585 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29236 | 9 | — | 0460-statistics-1.js |
| DISTS | 29246 | 7 | — | 0460-statistics-1.js |
| distCheck | 29255 | 7 | — | 0460-statistics-1.js |
| distPdf | 29263 | 14 | — | 0460-statistics-1.js |
| distMoments | 29295 | 7 | — | 0470-statistics-2.js |
| distRange | 29302 | 8 | — | 0470-statistics-2.js |
| distExpr | 29316 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29333 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29376 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29404 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29420 | 8 | — | 0470-statistics-2.js |
| tickNum | 29428 | 1 | — | 0470-statistics-2.js |
| binStep | 29432 | 10 | — | 0470-statistics-2.js |
| statPoly | 29443 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29464 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29466 | 1 | — | 0470-statistics-2.js |
| statsWith | 29470 | 6 | — | 0470-statistics-2.js |
| openStatsTool | 29476 | 700 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30176 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30539 | 1 | — | 0480-tools-1.js |
| toolMatches | 30540 | 6 | — | 0480-tools-1.js |
| toolTexts | 30551 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30564 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30573 | 4 | — | 0480-tools-1.js |
| toolMoment | 30582 | 1 | — | 0480-tools-1.js |
| toolCopy | 30583 | 1 | — | 0480-tools-1.js |
| toolKeep | 30584 | 1 | — | 0480-tools-1.js |
| toolMemo | 30586 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30587 | 1 | — | 0480-tools-1.js |
| itApi | 30588 | 8 | — | 0480-tools-1.js |
| loadCAD | 30597 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30603 | 4 | — | 0480-tools-1.js |
| cadApi | 30607 | 12 | — | 0480-tools-1.js |
| openCAD | 30619 | 4 | — | 0480-tools-1.js |
| pickCad | 30625 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 30650 | 8 | — | 0480-tools-1.js |
| cadArrived | 30658 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30685 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30688 | 4 | — | 0480-tools-1.js |
| arApi | 30694 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30701 | 3 | — | 0480-tools-1.js |
| loadTech | 30707 | 4 | — | 0480-tools-1.js |
| jsonOf | 30711 | 1 | — | 0480-tools-1.js |
| techApi | 30712 | 23 | — | 0480-tools-1.js |
| openTech | 30735 | 3 | — | 0480-tools-1.js |
| addToolLine | 30740 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 30753 | 1 | — | 0480-tools-1.js |
| itKindOf | 30758 | 15 | — | 0480-tools-1.js |
| itWork | 30773 | 4 | — | 0480-tools-1.js |
| itPreview | 30778 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 30787 | 6 | — | 0480-tools-1.js |
| updateItBand | 30796 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30812 | 3 | — | 0480-tools-1.js |
| useTool | 30815 | 11 | — | 0480-tools-1.js |
| toolRow | 30826 | 5 | — | 0480-tools-1.js |
| openTools | 30831 | 34 | — | 0480-tools-1.js |
| PH_CATS | 30874 | 2 | — | 0480-tools-1.js |
| PV | 30877 | 23 | — | 0480-tools-1.js |
| PHYS | 30902 | 144 | — | 0480-tools-1.js |
| sigDigits | 31047 | 8 | — | 0480-tools-1.js |
| sigRound | 31057 | 13 | — | 0480-tools-1.js |
| unitShow | 31071 | 1 | — | 0480-tools-1.js |
| supNum | 31072 | 1 | — | 0480-tools-1.js |
| unitDim | 31075 | 8 | — | 0480-tools-1.js |
| physValue | 31085 | 11 | — | 0480-tools-1.js |
| physParse | 31097 | 6 | — | 0480-tools-1.js |
| physSolve | 31104 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31144 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31341 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31342 | 1 | — | 0480-tools-1.js |
| prRng | 31345 | 5 | — | 0480-tools-1.js |
| prGcd | 31350 | 1 | — | 0480-tools-1.js |
| prQ | 31351 | 1 | — | 0480-tools-1.js |
| prQtext | 31352 | 1 | — | 0480-tools-1.js |
| prPoly | 31355 | 9 | — | 0480-tools-1.js |
| prMake | 31365 | 75 | — | 0480-tools-1.js |
| prSteps | 31441 | 1 | — | 0480-tools-1.js |
| prAsk | 31442 | 6 | — | 0480-tools-1.js |
| prAnswer | 31449 | 8 | — | 0480-tools-1.js |
| prParts | 31458 | 7 | — | 0480-tools-1.js |
| prJudge | 31466 | 23 | — | 0480-tools-1.js |
| prHint | 31490 | 11 | — | 0480-tools-1.js |
| prRedo | 31501 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31502 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31503 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31507 | 2 | — | 0480-tools-1.js |
| prIsIT | 31509 | 1 | — | 0480-tools-1.js |
| prSub | 31510 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31511 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31512 | 76 | — | 0480-tools-1.js |
| prAskIT | 31588 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31614 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 31626 | 18 | — | 0480-tools-1.js |
| prHintIT | 31645 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31673 | 32 | — | 0480-tools-1.js |
| itGoName | 31821 | 6 | — | 0490-tools-2.js |
| itGo | 31827 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31832 | 23 | — | 0490-tools-2.js |
| openITIndex | 31855 | 12 | — | 0490-tools-2.js |
| prPrintPage | 31869 | 13 | — | 0490-tools-2.js |
| prPrint | 31882 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 31892 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32002 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32086 | 1 | — | 0490-tools-2.js |
| cardOf | 32095 | 1 | — | 0490-tools-2.js |
| levelName | 32096 | 1 | — | 0490-tools-2.js |
| openLearn | 32097 | 30 | — | 0490-tools-2.js |
| cardGraph | 32128 | 34 | — | 0490-tools-2.js |
| cardExample | 32165 | 18 | — | 0490-tools-2.js |
| cardSection | 32183 | 1 | — | 0490-tools-2.js |
| symLearned | 32200 | 1 | — | 0490-tools-2.js |
| symDictInto | 32201 | 26 | — | 0490-tools-2.js |
| symExample | 32229 | 5 | — | 0490-tools-2.js |
| symSlider | 32235 | 25 | — | 0490-tools-2.js |
| openSymCard | 32261 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32288 | 33 | — | 0490-tools-2.js |
| openCard | 32322 | 34 | — | 0490-tools-2.js |
| autoArgs | 32357 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32367 | 27 | — | 0490-tools-2.js |
| keyWhere | 32398 | 8 | — | 0490-tools-2.js |
| howShown | 32406 | 1 | — | 0490-tools-2.js |
| howGo | 32407 | 1 | — | 0490-tools-2.js |
| howRow | 32408 | 9 | — | 0490-tools-2.js |
| cardForLine | 32418 | 24 | — | 0490-tools-2.js |
| cardKeys | 32443 | 1 | — | 0490-tools-2.js |
| cardHow | 32448 | 7 | — | 0490-tools-2.js |
| lsE | 32456 | 1 | — | 0490-tools-2.js |
| lsS | 32457 | 1 | — | 0490-tools-2.js |
| lessonFill | 32468 | 10 | — | 0490-tools-2.js |
| prHow | 32479 | 1 | — | 0490-tools-2.js |
| unitSheet | 32482 | 10 | — | 0490-tools-2.js |
| newestLine | 32495 | 1 | — | 0490-tools-2.js |
| openToolId | 32496 | 1 | — | 0490-tools-2.js |
| open3dTry | 32497 | 7 | — | 0490-tools-2.js |
| needLine | 32504 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32505 | 36 | — | 0490-tools-2.js |
| openAppCard | 32541 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32560 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32565 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32573 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 32585 | 8 | — | 0500-lists.js |
| openLists | 32593 | 6 | — | 0500-lists.js |
| recalcWithDigits | 32603 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 32660 | 2 | — | 0510-result-actions.js |
| copyActs | 32662 | 1 | — | 0510-result-actions.js |
| valueSheet | 32663 | 6 | — | 0510-result-actions.js |
| resultSheet | 32671 | 12 | — | 0510-result-actions.js |
| shownToEngine | 32685 | 7 | — | 0510-result-actions.js |
| keepResult | 32697 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 32864 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33066 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33099 | 10 | — | 0520-settings.js |
| fitBar | 33113 | 8 | — | 0520-settings.js |
| setPrecisionNow | 33124 | 10 | — | 0520-settings.js |
| precisionSheet | 33135 | 14 | — | 0520-settings.js |
| cycle | 33149 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33175 | 5 | — | 0530-about.js |
| shareApp | 33181 | 6 | — | 0530-about.js |
| sendFeedback | 33189 | 9 | — | 0530-about.js |
| openAbout | 33198 | 51 | — | 0530-about.js |
| loadLicenses | 33250 | 10 | — | 0530-about.js |
| openLicenses | 33260 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33290 | 1 | — | 0540-pro.js |
| proPrompt | 33296 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33333 | 5 | — | 0540-pro.js |
| openTerms | 33341 | 1 | — | 0540-pro.js |
| cautionLine | 33347 | 4 | — | 0540-pro.js |
| joinSentences | 33352 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33357 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33369 | 1 | — | 0540-pro.js |
| PRO_LINE | 33371 | 24 | — | 0540-pro.js |
| PRO_INFO | 33396 | 32 | — | 0540-pro.js |
| proFeatures | 33432 | 7 | — | 0540-pro.js |
| proIco | 33462 | 6 | — | 0540-pro.js |
| freeFeatures | 33469 | 6 | — | 0540-pro.js |
| openPro | 33475 | 7 | — | 0540-pro.js |
| proStrip | 33486 | 18 | — | 0540-pro.js |
| fillPro | 33504 | 78 | — | 0540-pro.js |
| buyPro | 33582 | 4 | — | 0540-pro.js |
| restorePro | 33586 | 5 | — | 0540-pro.js |
| proChanged | 33592 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 33608 | 30 | — | 0550-export.js |
| plainNumber | 33639 | 5 | — | 0550-export.js |
| clearHistImport | 33652 | 4 | histImport | 0550-export.js |
| importHistory | 33656 | 6 | histImport | 0550-export.js |
| csvContext | 33677 | 6 | — | 0550-export.js |
| readContext | 33683 | 13 | — | 0550-export.js |
| mapSnapshot | 33696 | 1 | — | 0550-export.js |
| fitFormOk | 33701 | 1 | — | 0550-export.js |
| histArith | 33702 | 16 | — | 0550-export.js |
| histValueOk | 33718 | 1 | — | 0550-export.js |
| histDec | 33726 | 1 | — | 0550-export.js |
| histKindCell | 33732 | 1 | — | 0550-export.js |
| histSolFits | 33738 | 7 | — | 0550-export.js |
| histValueFits | 33748 | 14 | — | 0550-export.js |
| histToolFromFile | 33766 | 15 | — | 0550-export.js |
| histKeyExpr | 33782 | 1 | — | 0550-export.js |
| histFromComma | 33784 | 7 | — | 0550-export.js |
| histFromFile | 33795 | 6 | — | 0550-export.js |
| histExprFromFile | 33804 | 4 | — | 0550-export.js |
| histMinute | 33810 | 1 | — | 0550-export.js |
| histFileSame | 33823 | 24 | — | 0550-export.js |
| histAnswerKey | 33850 | 6 | — | 0550-export.js |
| histSameLine | 33856 | 7 | — | 0550-export.js |
| renumberRead | 33867 | 13 | histNo | 0550-export.js |
| histTimeFromFile | 33881 | 6 | — | 0550-export.js |
| parseHistoryFile | 33888 | 69 | — | 0550-export.js |
| histCsvKey | 33964 | 1 | — | 0550-export.js |
| readHistoryFile | 33973 | 69 | histPinned | 0550-export.js |
| historyFileText | 34046 | 1 | — | 0550-export.js |
| exportHistory | 34049 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34080 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34085 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34093 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34103 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34109 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34118 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34136 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34166 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34189 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34196 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34231 | 7 | — | 0570-back-pause.js |
| resetKeys | 34242 | 20 | — | 0570-back-pause.js |
| resetSheet | 34262 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34287 | 12 | — | 0570-back-pause.js |
| undoReady | 34301 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34305 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34307 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34310 | 7 | — | 0570-back-pause.js |
| resetAll | 34317 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34347 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34353 | 10 | — | 0570-back-pause.js |
| resetUndo | 34363 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34423 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34432 | 9 | — | 0570-back-pause.js |
| plainObj | 34441 | 1 | — | 0570-back-pause.js |
| nameOk | 34443 | 1 | — | 0570-back-pause.js |
| textOk | 34444 | 1 | — | 0570-back-pause.js |
| defVarOk | 34445 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34446 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34449 | 2 | — | 0570-back-pause.js |
| backupValue | 34452 | 51 | — | 0570-back-pause.js |
| backupCheck | 34506 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 34555 | 4 | — | 0570-back-pause.js |
| utf8Size | 34580 | 10 | — | 0570-back-pause.js |
| megabytes | 34590 | 1 | — | 0570-back-pause.js |
| groupedInt | 34591 | 1 | — | 0570-back-pause.js |
| backupOver | 34593 | 35 | — | 0570-back-pause.js |
| backupData | 34629 | 23 | — | 0570-back-pause.js |
| backupExport | 34652 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 34689 | 12 | — | 0570-back-pause.js |
| backupImportPick | 34703 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 34721 | 13 | — | 0570-back-pause.js |
| backupArrived | 34735 | 7 | — | 0570-back-pause.js |
| backupSheet | 34743 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 34773 | 12 | — | 0570-back-pause.js |
| backupApply | 34785 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 34833 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 34834 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 34867 | 3 | — | 0580-boot.js |
| activeSkin | 34870 | 1 | — | 0580-boot.js |
| skinFace | 34872 | 6 | — | 0580-boot.js |
| openSettingAt | 34879 | 8 | — | 0580-boot.js |
| openThemes | 34888 | 5 | — | 0580-boot.js |
| closeSkinTip | 34898 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 34899 | 21 | skinTip | 0580-boot.js |
| tellBars | 34923 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 34933 | 7 | — | 0580-boot.js |
| addKeyHint | 34941 | 4 | — | 0580-boot.js |
| syncKeyHints | 34945 | 6 | — | 0580-boot.js |
| fitKeyHints | 34953 | 13 | — | 0580-boot.js |
| applyTheme | 34967 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 34998 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35022 | 20 | — | 0580-boot.js |
| chooseLanguage | 35045 | 5 | — | 0580-boot.js |
| langAutoLabel | 35051 | 5 | — | 0580-boot.js |
| langAutoNote | 35056 | 1 | — | 0580-boot.js |
| setLanguage | 35057 | 25 | — | 0580-boot.js |
| boot | 35106 | 28 | — | 0580-boot.js |
| startupMark | 35139 | 8 | — | 0580-boot.js |
| startEngine | 35147 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |

# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,042、ページの関数の一番上の関数 1,535、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21795 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29355 | 700 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28464 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23168 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21539 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4856 | 240 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26324 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24585 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15395 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 32738 | 202 | settings | 0520-settings.js |
| liquidPaint | 20625 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 23805 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8351 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 31020 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19619 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12638 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 17958 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15618 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18715 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20417 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30055 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28070 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 24890 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 30778 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16181 | 141 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15142 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 14898 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13274 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20091 | 133 | 3D plot | 0300-3d-plot-2.js |
| casTry | 4290 | 130 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10658 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1333 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2323 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26554 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1232 | 11 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10082 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1340 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1829 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2064 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25062 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7511 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2288 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25179 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28343 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1337 | 45 | 2 | keepLine, releaseKept |
| histSel | 1313 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1342 | 7 | 2 | liveCell, liveCellOff |
| page | 1624 | 7 | 2 | setPage, settingsChanged |
| sugData | 11527 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 34670 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1313 | 4 | 2 | closeNews, showNews |
| fromBand | 1343 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4833 | 3 | 2 | commit, commitWork |
| stopping | 4833 | 3 | 2 | commit, commitWork |
| skinTip | 34735 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1313 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1342 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1413 | 2 | 2 | autoFold, foldKeys |
| refitT | 569 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 633 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1313 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1341 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4833 | 1 | 2 | commitWork, startEngine |
| nextOpts | 10989 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11527 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11527 | 1 | 2 | keepLine, updateSuggest |
| histImport | 33523 | 1 | 2 | clearHistImport, importHistory |
| S | 601 | 79 | 1 | openSettings |
| NF | 672 | 45 | 1 | applyNumFmt |
| commaMode | 672 | 36 | 1 | applyNumFmt |
| engineReady | 2888 | 11 | 1 | startEngine |
| ansNos | 1248 | 8 | 1 | setAnsNos |
| PRO | 847 | 6 | 1 | proChanged |
| keysFolded | 1873 | 6 | 1 | foldKeys |
| dualKeys | 1829 | 5 | 1 | applyDualKeys |
| histTouching | 1356 | 4 | 1 | histTouchEnd |
| rpnKeys | 1782 | 4 | 1 | buildKeypad |
| digitsSeen | 25774 | 4 | 1 | digitsMark |
| histReveal | 1346 | 3 | 1 | revealHistLine |
| pinch | 1473 | 3 | 1 | bindPinch |
| olderJob | 7511 | 3 | 1 | renderHistory |
| engineName | 33039 | 3 | 1 | startEngine |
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
| digitSpaces | 794 | 14 | — | 0050-number-format.js |
| formatProblem | 809 | 26 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 848 | 8 | — | 0060-pro.js |
| proOffered | 856 | 1 | — | 0060-pro.js |
| hasPro | 857 | 1 | — | 0060-pro.js |
| proGate | 928 | 6 | — | 0060-pro.js |
| maxPrecision | 934 | 1 | — | 0060-pro.js |
| try3dLeft | 944 | 4 | — | 0060-pro.js |
| can3d | 948 | 1 | — | 0060-pro.js |
| may3d | 950 | 1 | — | 0060-pro.js |
| open3dOk | 952 | 6 | — | 0060-pro.js |
| startTry3d | 958 | 6 | — | 0060-pro.js |
| endTry3d | 965 | 7 | — | 0060-pro.js |
| showTry3d | 972 | 1 | — | 0060-pro.js |
| trycadLeft | 977 | 1 | — | 0060-pro.js |
| trycadMark | 981 | 1 | — | 0060-pro.js |
| trycadWasOn | 982 | 1 | — | 0060-pro.js |
| cadOk | 983 | 12 | — | 0060-pro.js |
| endTrycad | 995 | 6 | — | 0060-pro.js |
| left3d | 1003 | 6 | — | 0060-pro.js |
| reviewApi | 1033 | 4 | — | 0060-pro.js |
| reviewRec | 1037 | 1 | — | 0060-pro.js |
| installTime | 1045 | 6 | — | 0060-pro.js |
| reviewWhy | 1052 | 17 | — | 0060-pro.js |
| reviewMoment | 1070 | 6 | — | 0060-pro.js |
| askReview | 1076 | 6 | — | 0060-pro.js |
| reviewNote | 1082 | 1 | — | 0060-pro.js |
| noteUse | 1088 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1093 | 8 | — | 0060-pro.js |
| reviewDone | 1102 | 7 | — | 0060-pro.js |
| decimalsOnly | 1116 | 1 | — | 0060-pro.js |
| optsFor | 1117 | 4 | — | 0060-pro.js |
| addNotes | 1124 | 4 | — | 0060-pro.js |
| exactBeside | 1131 | 4 | — | 0060-pro.js |
| plainerForms | 1135 | 16 | — | 0060-pro.js |
| engineOpts | 1151 | 7 | — | 0060-pro.js |
| timeLimit | 1161 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1179 | 14 | — | 0070-history.js |
| histLineCheck | 1214 | 1 | — | 0070-history.js |
| histNoOf | 1231 | 1 | — | 0070-history.js |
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
| action | 2527 | 86 | — | 0080-elements-1.js |
| toggleKeyboard | 2614 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2732 | 14 | — | 0080-elements-1.js |
| autosize | 2746 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2768 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2775 | 15 | — | 0080-elements-1.js |
| revealX | 2790 | 15 | — | 0080-elements-1.js |
| focusExpr | 2805 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 2823 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 2855 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2871 | 7 | — | 0090-elements-2.js |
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
| showPreviewIn | 4741 | 35 | — | 0100-giac-1.js |
| inchHint | 4779 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4790 | 1 | — | 0100-giac-1.js |
| symbolNote | 4793 | 20 | — | 0100-giac-1.js |
| inchNote | 4813 | 11 | — | 0100-giac-1.js |
| cutMessage | 4825 | 6 | — | 0100-giac-1.js |
| commit | 4844 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4856 | 240 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5111 | 1 | — | 0100-giac-1.js |
| keptStale | 5112 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5114 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5118 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5125 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5169 | 19 | — | 0100-giac-1.js |
| releaseKept | 5190 | 31 | kept | 0100-giac-1.js |
| keptCut | 5226 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5274 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5298 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5308 | 16 | — | 0100-giac-1.js |
| definitionMade | 5324 | 27 | — | 0100-giac-1.js |
| setInput | 5352 | 8 | — | 0100-giac-1.js |
| ansResolved | 5366 | 13 | — | 0110-giac-2.js |
| ansAgain | 5384 | 22 | ansLater | 0110-giac-2.js |
| announce | 5429 | 7 | — | 0110-giac-2.js |
| formBoxes | 5462 | 1 | — | 0110-giac-2.js |
| cfRow | 5464 | 1 | — | 0110-giac-2.js |
| cfCol | 5465 | 1 | — | 0110-giac-2.js |
| cfOp | 5466 | 1 | — | 0110-giac-2.js |
| cfBig | 5467 | 1 | — | 0110-giac-2.js |
| cfT | 5468 | 1 | — | 0110-giac-2.js |
| cfLbl | 5469 | 1 | — | 0110-giac-2.js |
| textWidth | 5569 | 1 | — | 0110-giac-2.js |
| cfTeX | 5571 | 1 | — | 0110-giac-2.js |
| renderTeX | 5572 | 4 | — | 0110-giac-2.js |
| scanBox | 5580 | 11 | — | 0110-giac-2.js |
| boxText | 5592 | 5 | — | 0110-giac-2.js |
| isName | 5597 | 1 | — | 0110-giac-2.js |
| asUnknown | 5600 | 5 | — | 0110-giac-2.js |
| formUnknown | 5608 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5610 | 9 | — | 0110-giac-2.js |
| formVar | 5620 | 5 | — | 0110-giac-2.js |
| formValue | 5625 | 10 | — | 0110-giac-2.js |
| eqNames | 5636 | 4 | — | 0110-giac-2.js |
| countEq | 5640 | 1 | — | 0110-giac-2.js |
| formProblems | 5642 | 36 | — | 0110-giac-2.js |
| formMissing | 5679 | 9 | — | 0110-giac-2.js |
| openForm | 5689 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5810 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5872 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5896 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 5946 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 5950 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 5985 | 7 | — | 0110-giac-2.js |
| showCellPos | 5992 | 5 | — | 0110-giac-2.js |
| matrixExpr | 5997 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6025 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6035 | 1 | — | 0110-giac-2.js |
| buildEquations | 6036 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6070 | 2 | — | 0110-giac-2.js |
| removeEquation | 6072 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6083 | 6 | — | 0110-giac-2.js |
| eqSide | 6090 | 5 | — | 0110-giac-2.js |
| solveExpr | 6095 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6109 | 4 | — | 0110-giac-2.js |
| closeForm | 6113 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6125 | 4 | — | 0110-giac-2.js |
| focusBox | 6132 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6141 | 11 | — | 0110-giac-2.js |
| formEnter | 6155 | 17 | — | 0110-giac-2.js |
| formChanged | 6172 | 63 | — | 0110-giac-2.js |
| revealResult | 6239 | 14 | — | 0110-giac-2.js |
| formInsert | 6254 | 17 | — | 0110-giac-2.js |
| formCalculate | 6271 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6296 | 8 | — | 0110-giac-2.js |
| formRestore | 6304 | 8 | — | 0110-giac-2.js |
| formRemember | 6313 | 19 | — | 0110-giac-2.js |
| keepDraft | 6335 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6340 | 5 | — | 0110-giac-2.js |
| formStep | 6346 | 14 | — | 0110-giac-2.js |
| formClear | 6360 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6371 | 23 | — | 0110-giac-2.js |
| matrixCells | 6395 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6405 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6418 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6435 | 6 | — | 0110-giac-2.js |
| pasteValue | 6443 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6451 | 10 | — | 0110-giac-2.js |
| pastedValues | 6462 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6473 | 48 | — | 0110-giac-2.js |
| pastedExpr | 6528 | 8 | — | 0110-giac-2.js |
| pasteToHistory | 6536 | 26 | — | 0110-giac-2.js |
| undoPasteToHistory | 6562 | 27 | — | 0110-giac-2.js |
| parseBlock | 6589 | 17 | — | 0110-giac-2.js |
| formPaste | 6606 | 42 | — | 0110-giac-2.js |
| splitTop | 6650 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6661 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6704 | 8 | — | 0110-giac-2.js |
| hasX | 6718 | 1 | — | 0110-giac-2.js |
| hasVar | 6719 | 1 | — | 0110-giac-2.js |
| r6 | 6720 | 1 | — | 0110-giac-2.js |
| eqVars | 6721 | 4 | — | 0110-giac-2.js |
| formGraphable | 6725 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6745 | 11 | — | 0110-giac-2.js |
| around | 6756 | 1 | — | 0110-giac-2.js |
| pairText | 6757 | 1 | — | 0110-giac-2.js |
| formGraph | 6758 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6842 | 11 | — | 0120-giac-3.js |
| plotSystem | 6854 | 15 | — | 0120-giac-3.js |
| matrixRows | 6880 | 15 | — | 0120-giac-3.js |
| graphRoute | 6895 | 32 | — | 0120-giac-3.js |
| graphOf | 6927 | 23 | — | 0120-giac-3.js |
| graphLabel | 6951 | 2 | — | 0120-giac-3.js |
| plottable | 6958 | 3 | — | 0120-giac-3.js |
| updateNextBox | 6967 | 1 | — | 0120-giac-3.js |
| beforeClose | 6969 | 4 | — | 0120-giac-3.js |
| selectBox | 6975 | 17 | — | 0120-giac-3.js |
| firstPart | 6994 | 5 | — | 0120-giac-3.js |
| referenceParts | 7010 | 5 | — | 0120-giac-3.js |
| referenceText | 7015 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7016 | 1 | — | 0120-giac-3.js |
| lineRefs | 7017 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7018 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7040 | 18 | — | 0120-giac-3.js |
| insertText | 7061 | 7 | — | 0120-giac-3.js |
| wrapValue | 7068 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7082 | 7 | — | 0120-giac-3.js |
| roundHowText | 7090 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7096 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7121 | 4 | — | 0120-giac-3.js |
| halfUlp | 7126 | 5 | — | 0120-giac-3.js |
| applyUnc | 7133 | 9 | — | 0120-giac-3.js |
| settlePM | 7146 | 1 | — | 0120-giac-3.js |
| settleUnc | 7151 | 21 | — | 0120-giac-3.js |
| pmRight | 7190 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7191 | 1 | — | 0120-giac-3.js |
| lossKind | 7192 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7207 | 1 | — | 0120-giac-3.js |
| lossFound | 7210 | 17 | — | 0120-giac-3.js |
| settleLoss | 7229 | 31 | — | 0120-giac-3.js |
| lossPreview | 7262 | 6 | — | 0120-giac-3.js |
| decParts | 7269 | 6 | — | 0120-giac-3.js |
| sigDigits | 7276 | 1 | — | 0120-giac-3.js |
| roundSig | 7278 | 12 | — | 0120-giac-3.js |
| decAgree | 7291 | 7 | — | 0120-giac-3.js |
| curPrecision | 7299 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7303 | 1 | — | 0120-giac-3.js |
| ansBack | 7319 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7338 | 1 | — | 0120-giac-3.js |
| hpGet | 7339 | 1 | — | 0120-giac-3.js |
| lineUsable | 7341 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7343 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7347 | 5 | — | 0120-giac-3.js |
| refApprox | 7353 | 10 | — | 0120-giac-3.js |
| refineRefs | 7367 | 23 | — | 0120-giac-3.js |
| lineAgain | 7393 | 1 | — | 0120-giac-3.js |
| bigExact | 7394 | 15 | — | 0120-giac-3.js |
| endsWithValue | 7421 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7433 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7439 | 4 | — | 0120-giac-3.js |
| insertResult | 7444 | 32 | tapRef | 0120-giac-3.js |
| addTapMark | 7478 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7487 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7489 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7495 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7496 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7504 | 1 | — | 0120-giac-3.js |
| renderHistory | 7512 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7551 | 4 | — | 0120-giac-3.js |
| drawOlder | 7555 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7570 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7574 | 12 | — | 0120-giac-3.js |
| historyItem | 7587 | 60 | — | 0120-giac-3.js |
| fitResultBox | 7649 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7675 | 16 | — | 0120-giac-3.js |
| oneItems | 7696 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7697 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7698 | 11 | — | 0120-giac-3.js |
| oneLines | 7709 | 14 | — | 0120-giac-3.js |
| edgeFade | 7725 | 6 | — | 0120-giac-3.js |
| fadeSel | 7735 | 1 | — | 0120-giac-3.js |
| fadesIn | 7736 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7749 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7758 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7784 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7835 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7836 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7844 | 32 | sheetResolve | 0120-giac-3.js |
| historyMenu | 7876 | 89 | — | 0120-giac-3.js |
| functionOfX | 7968 | 8 | — | 0120-giac-3.js |
| outerParens | 7977 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 7996 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8055 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8065 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8075 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8088 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8092 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8104 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8115 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8118 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8138 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8144 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8145 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8152 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8179 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8199 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8309 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8351 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8540 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8605 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8637 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8657 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9769 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9781 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9804 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9807 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9811 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9828 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9829 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9841 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9852 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 9914 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 9953 | 112 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 10066 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10108 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10115 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10116 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10129 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10130 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10131 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10137 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10163 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10171 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10237 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10279 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10288 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10297 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10306 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10316 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10330 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10346 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10351 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10363 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10364 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10365 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10366 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10370 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10373 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10384 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10385 | 9 | — | 0150-a-line-of-the.js |
| editRefs | 10398 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10409 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10410 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10412 | 26 | — | 0150-a-line-of-the.js |
| editDependents | 10440 | 12 | — | 0150-a-line-of-the.js |
| isAnsNow | 10455 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10456 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10467 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10480 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10514 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10526 | 123 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10650 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10659 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10676 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10685 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10706 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10712 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10733 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10739 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10749 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10764 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10796 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10801 | 36 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 10838 | 9 | undoText | 0150-a-line-of-the.js |
| panel | 10851 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 10895 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 10962 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 10970 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 10990 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 10995 | 14 | — | 0160-examples.js |
| runStarter | 11009 | 6 | nextOpts | 0160-examples.js |
| useExample | 11157 | 5 | — | 0160-examples.js |
| openExamples | 11162 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11196 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11231 | 7 | — | 0170-catalogs.js |
| catName | 11275 | 1 | — | 0170-catalogs.js |
| openCatalog | 11394 | 73 | — | 0170-catalogs.js |
| catalogRow | 11467 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11500 | 11 | — | 0170-catalogs.js |
| useItem | 11511 | 5 | — | 0170-catalogs.js |
| unitText | 11553 | 5 | — | 0170-catalogs.js |
| loadSugData | 11558 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11565 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11593 | 11 | — | 0170-catalogs.js |
| lookupUnit | 11604 | 15 | — | 0170-catalogs.js |
| unitsIn | 11621 | 14 | — | 0170-catalogs.js |
| unitNote | 11635 | 1 | — | 0170-catalogs.js |
| conversionChips | 11637 | 13 | — | 0170-catalogs.js |
| nameChips | 11652 | 40 | — | 0170-catalogs.js |
| unitCategory | 11693 | 4 | — | 0170-catalogs.js |
| showSuggest | 11697 | 11 | — | 0170-catalogs.js |
| applySuggest | 11709 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 11730 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11770 | 62 | — | 0170-catalogs.js |
| argContext | 11837 | 18 | — | 0170-catalogs.js |
| updateArgHint | 11855 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 11890 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 11918 | 1 | — | 0180-plot.js |
| topParts | 11920 | 12 | — | 0180-plot.js |
| topEquals | 11933 | 9 | — | 0180-plot.js |
| lineItems | 11945 | 28 | — | 0180-plot.js |
| equal2dKey | 11977 | 1 | — | 0180-plot.js |
| equal2dFor | 11978 | 9 | — | 0180-plot.js |
| plotItems | 11987 | 7 | — | 0180-plot.js |
| boxKind | 11995 | 1 | — | 0180-plot.js |
| tRange | 11997 | 1 | — | 0180-plot.js |
| sampleCurve | 11999 | 27 | — | 0180-plot.js |
| marchCells | 12028 | 48 | — | 0180-plot.js |
| gridAxis | 12076 | 1 | — | 0180-plot.js |
| computeImplicit | 12078 | 45 | — | 0180-plot.js |
| implicitWindow | 12124 | 8 | — | 0180-plot.js |
| shownExpr | 12135 | 1 | — | 0180-plot.js |
| setItems | 12136 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12173 | 1 | — | 0190-sliders.js |
| sliderLetters | 12175 | 13 | — | 0190-sliders.js |
| withSliders | 12189 | 4 | — | 0190-sliders.js |
| sliderOf | 12196 | 9 | — | 0190-sliders.js |
| sliderSet | 12205 | 5 | — | 0190-sliders.js |
| sliderNum | 12211 | 5 | — | 0190-sliders.js |
| sliderValues | 12216 | 5 | — | 0190-sliders.js |
| sliderShown | 12221 | 1 | — | 0190-sliders.js |
| sliderBox | 12224 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12350 | 22 | — | 0190-sliders.js |
| sliderGif | 12374 | 39 | — | 0190-sliders.js |
| frameWithBand | 12414 | 12 | — | 0190-sliders.js |
| closedCurve | 12428 | 6 | — | 0190-sliders.js |
| selfCrossings | 12440 | 35 | — | 0190-sliders.js |
| crossesItself | 12475 | 38 | — | 0190-sliders.js |
| overlapShare | 12516 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12552 | 1 | — | 0190-sliders.js |
| curveValue | 12553 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12567 | 23 | — | 0190-sliders.js |
| computeCurves | 12590 | 9 | — | 0190-sliders.js |
| curvesBox | 12600 | 8 | — | 0190-sliders.js |
| drawCurves | 12608 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12628 | 10 | — | 0190-sliders.js |
| openPlot | 12638 | 174 | — | 0190-sliders.js |
| openPlotWith | 12820 | 30 | — | 0190-sliders.js |
| askEngine | 12856 | 4 | — | 0190-sliders.js |
| numValue | 12864 | 4 | — | 0190-sliders.js |
| exactText | 12869 | 4 | — | 0190-sliders.js |
| applyPending | 12874 | 35 | — | 0190-sliders.js |
| compute | 12909 | 84 | — | 0190-sliders.js |
| autoView | 12993 | 50 | — | 0190-sliders.js |
| ctlRoom | 13044 | 4 | — | 0190-sliders.js |
| withoutRoom | 13049 | 5 | — | 0190-sliders.js |
| gifRoom | 13055 | 5 | — | 0190-sliders.js |
| niceStep | 13060 | 6 | — | 0190-sliders.js |
| engineNum | 13067 | 3 | — | 0190-sliders.js |
| fmt | 13071 | 7 | — | 0190-sliders.js |
| gridValues | 13080 | 8 | — | 0190-sliders.js |
| viewOk | 13089 | 4 | — | 0190-sliders.js |
| draw | 13093 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13204 | 27 | — | 0190-sliders.js |
| shortValue | 13233 | 10 | — | 0190-sliders.js |
| zoom | 13243 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13274 | 134 | — | 0190-sliders.js |
| showPoint | 13408 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13434 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13480 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13481 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13486 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13502 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13506 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13507 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13522 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13548 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13555 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13570 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13611 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13615 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13616 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13618 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13627 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13638 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13649 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13660 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13684 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13697 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13718 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13725 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13732 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13751 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13769 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13771 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13784 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13811 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13813 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13818 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 13831 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 13839 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 13841 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 13860 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 13883 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 13889 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 13896 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 13915 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 13941 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 13953 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 13966 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 13973 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 13974 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 13976 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 13977 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 13983 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14000 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14027 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14094 | 56 | — | 0230-area.js |
| syncAreaBox | 14151 | 8 | — | 0230-area.js |
| setAreaOpen | 14161 | 11 | — | 0230-area.js |
| revToggled | 14174 | 11 | — | 0230-area.js |
| revFailed | 14193 | 6 | — | 0230-area.js |
| revLit | 14199 | 1 | — | 0230-area.js |
| revTo3d | 14200 | 25 | — | 0230-area.js |
| revHint | 14227 | 5 | — | 0230-area.js |
| revReady | 14234 | 7 | — | 0230-area.js |
| buildShapes | 14245 | 27 | — | 0230-area.js |
| buildShapes2d | 14272 | 1 | — | 0230-area.js |
| drawShape2d | 14275 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14286 | 19 | — | 0230-area.js |
| areaG | 14305 | 1 | — | 0230-area.js |
| areaTyped | 14309 | 1 | — | 0230-area.js |
| areaPairChanged | 14310 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14377 | 16 | — | 0230-area.js |
| findCrossings | 14395 | 32 | — | 0230-area.js |
| niceNumber | 14429 | 14 | — | 0230-area.js |
| short | 14443 | 1 | — | 0230-area.js |
| numberPart | 14445 | 4 | — | 0230-area.js |
| splitRoots | 14450 | 8 | — | 0230-area.js |
| computeArea | 14461 | 9 | — | 0230-area.js |
| areaKey | 14471 | 4 | — | 0230-area.js |
| showAreaMode | 14475 | 7 | — | 0230-area.js |
| setAreaMode | 14482 | 11 | — | 0230-area.js |
| revealArea | 14494 | 9 | — | 0230-area.js |
| computeAreaOnly | 14504 | 72 | — | 0230-area.js |
| numberPartVec | 14576 | 1 | — | 0230-area.js |
| seriesY | 14579 | 11 | — | 0230-area.js |
| drawArea | 14590 | 88 | — | 0230-area.js |
| fmtK | 14679 | 5 | — | 0230-area.js |
| revState | 14685 | 4 | — | 0230-area.js |
| revUndoable | 14689 | 12 | — | 0230-area.js |
| revRestore | 14701 | 7 | — | 0230-area.js |
| revOpen | 14709 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14728 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14729 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14731 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14734 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14743 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14746 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14758 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14792 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14799 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14807 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 14827 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 14837 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 14841 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 14896 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 14898 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15036 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15063 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15142 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15284 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15316 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15329 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15345 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15346 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15348 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15360 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15373 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15380 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15384 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15395 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15601 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15618 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15784 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15802 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15805 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 15829 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 15849 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 15856 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 15881 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 15894 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 15960 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16073 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16108 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16121 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16150 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16172 | 1 | — | 0260-volume.js |
| shapeTo3d | 16174 | 7 | — | 0260-volume.js |
| buildVolume3d | 16181 | 141 | — | 0260-volume.js |
| volumeAuto | 16324 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16336 | 5 | — | 0260-volume.js |
| drawSphere | 16343 | 25 | — | 0260-volume.js |
| clearVolume | 16369 | 8 | — | 0260-volume.js |
| setVolumeShade | 16379 | 14 | — | 0260-volume.js |
| solidNow | 16401 | 7 | — | 0260-volume.js |
| showSolidValues | 16408 | 17 | — | 0260-volume.js |
| solidRefresh | 16426 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16431 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16438 | 30 | — | 0260-volume.js |
| volumeSetup | 16469 | 10 | — | 0260-volume.js |
| realRegion | 16489 | 9 | — | 0260-volume.js |
| findRealRegion | 16498 | 58 | — | 0260-volume.js |
| signChanges | 16557 | 9 | — | 0260-volume.js |
| polar | 16566 | 1 | — | 0260-volume.js |
| regionExpr | 16569 | 6 | — | 0260-volume.js |
| regionNumeric | 16577 | 10 | — | 0260-volume.js |
| regionDigits | 16588 | 1 | — | 0260-volume.js |
| regionExact | 16594 | 1 | — | 0260-volume.js |
| regionIntegral | 16597 | 9 | — | 0260-volume.js |
| aboutValue | 16607 | 1 | — | 0260-volume.js |
| computeVolume | 16610 | 32 | — | 0260-volume.js |
| encOffer | 16645 | 9 | — | 0260-volume.js |
| computeSurface | 16656 | 64 | — | 0260-volume.js |
| encD | 16743 | 1 | — | 0260-volume.js |
| encGrid | 16745 | 5 | — | 0260-volume.js |
| encParts | 16751 | 22 | — | 0260-volume.js |
| encEdge | 16775 | 14 | — | 0260-volume.js |
| nearSimples | 16790 | 12 | — | 0260-volume.js |
| nearSimple | 16802 | 1 | — | 0260-volume.js |
| shiftSq | 16804 | 1 | — | 0260-volume.js |
| encValues | 16806 | 1 | — | 0260-volume.js |
| encRound | 16808 | 39 | — | 0260-volume.js |
| encRect | 16849 | 33 | — | 0260-volume.js |
| encSum | 16884 | 28 | — | 0260-volume.js |
| encNumeric | 16914 | 6 | — | 0260-volume.js |
| encText | 16921 | 12 | — | 0260-volume.js |
| encExpr | 16935 | 13 | — | 0260-volume.js |
| encIntegral | 16950 | 20 | — | 0260-volume.js |
| encRegion | 16973 | 34 | — | 0260-volume.js |
| computeEnclosed | 17008 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17097 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17098 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17112 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17129 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17131 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17230 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17302 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17319 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17319 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17321 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17328 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17343 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17351 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17357 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17391 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17401 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17412 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17496 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17502 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17520 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17593 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17595 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17604 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17629 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17660 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17726 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17746 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17759 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17770 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17771 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17777 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 17827 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 17828 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 17834 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 17858 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 17867 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 17898 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 17905 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 17908 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 17915 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 17933 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 17937 | 13 | — | 0290-3d-plot-1.js |
| viridis | 17952 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 17957 | 1 | — | 0290-3d-plot-1.js |
| build3d | 17958 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 18133 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18146 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18196 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18204 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18220 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18254 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18272 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18273 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18280 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18286 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18298 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18303 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18318 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18337 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18358 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18408 | 10 | — | 0290-3d-plot-1.js |
| labText | 18419 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18422 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18423 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18434 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18449 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18454 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18473 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18488 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18517 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18519 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18521 | 1 | — | 0290-3d-plot-1.js |
| digits | 18523 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18533 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18537 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18544 | 29 | — | 0290-3d-plot-1.js |
| digText | 18574 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18583 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18585 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18587 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18591 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18603 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18683 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18692 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18708 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18715 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 18879 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 18906 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 18935 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 18956 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 18968 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 18981 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 18994 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19054 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19057 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19086 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19164 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19195 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19237 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19283 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19290 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19296 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19305 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19310 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19316 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19317 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19318 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19322 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19323 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19324 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19332 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19384 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19408 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19465 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19495 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19526 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19550 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19557 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19612 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19619 | 177 | — | 0300-3d-plot-2.js |
| matLook | 19830 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 19849 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 19892 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 19895 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 19896 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 19898 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 19902 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 19908 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20023 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20071 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20091 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20226 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20239 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20296 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20417 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20582 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20625 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 20825 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 20846 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 20848 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 20859 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 20878 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 20909 | 1 | — | 0310-3d-plot-3.js |
| pp | 20911 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 20914 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 20921 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 20931 | 5 | — | 0310-3d-plot-3.js |
| earClip | 20938 | 32 | — | 0310-3d-plot-3.js |
| revolve | 20976 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21016 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21024 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21031 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21061 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21063 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21070 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21087 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21101 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21176 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21291 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21361 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21390 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21443 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21468 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21527 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21539 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21791 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21795 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22578 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22591 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22612 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22643 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 22863 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 22864 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 22866 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 22875 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 22876 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 22878 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 22881 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 22882 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 22888 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 22899 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 22900 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 22913 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 22946 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 22958 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 22978 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23001 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23025 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23046 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23061 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23081 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23106 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23116 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23139 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23168 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23690 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23696 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23698 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 23717 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23775 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 23779 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 23785 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23793 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23805 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24005 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24008 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24011 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24012 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24013 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24039 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24046 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24058 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24067 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24087 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24110 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24116 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24120 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24139 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24177 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24221 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24255 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24257 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24258 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24264 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24266 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24278 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24291 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24303 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24314 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24333 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24346 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24368 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24375 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24387 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24392 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24437 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24465 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24480 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24517 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24585 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24794 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24819 | 14 | — | 0380-user-definitions.js |
| noteNames | 24834 | 10 | — | 0380-user-definitions.js |
| defineAgain | 24850 | 26 | — | 0380-user-definitions.js |
| renameDef | 24880 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 24889 | 1 | — | 0380-user-definitions.js |
| openDefs | 24890 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25037 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25045 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25063 | 9 | — | 0390-exchange-rates.js |
| openRates | 25072 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25106 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 25117 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25128 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25138 | 23 | — | 0400-history-search-selection.js |
| openHistSelect | 25180 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25200 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25211 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25224 | 11 | selLast | 0400-history-search-selection.js |
| updateSelected | 25235 | 38 | selSeq | 0400-history-search-selection.js |
| answerNumber | 25276 | 12 | — | 0400-history-search-selection.js |
| valueNumber | 25289 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 25296 | 12 | — | 0400-history-search-selection.js |
| selMore | 25308 | 49 | — | 0400-history-search-selection.js |
| numbersTo | 25358 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25363 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25374 | 4 | — | 0400-history-search-selection.js |
| tableAnswer | 25378 | 14 | — | 0400-history-search-selection.js |
| tableExpr | 25395 | 5 | — | 0400-history-search-selection.js |
| copySelectedTable | 25400 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25425 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25450 | 12 | — | 0410-memory-keys.js |
| showMemory | 25462 | 4 | — | 0410-memory-keys.js |
| memOp | 25466 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25519 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25536 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25546 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25552 | 5 | — | 0420-what-is-new.js |
| closeNews | 25559 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25560 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25605 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25628 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25629 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25632 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25643 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25645 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25674 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25684 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25689 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25698 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25748 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 25750 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 25766 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 25775 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 25783 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 25800 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 25822 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 25840 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 25847 | 14 | — | 0430-display-digits-per-screen.js |
| seenExact | 25863 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 25866 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 25872 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 25881 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 25891 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 25902 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 25925 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 25946 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 25947 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 25961 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 25967 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 25973 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 25988 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26092 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26099 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26127 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26133 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26142 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26149 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26158 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26163 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26168 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26169 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26170 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26179 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26184 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26195 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26202 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26226 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26229 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26246 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26277 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26284 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26287 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26290 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26294 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26305 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26324 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26539 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26557 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26559 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26567 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26570 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26579 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26586 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26593 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26621 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26622 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26626 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26638 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26652 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26714 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 26747 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 26836 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 26849 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 26882 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 26945 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 26947 | 30 | — | 0440-everyday-calculations.js |
| investLine | 26983 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 26990 | 1 | — | 0445-everyday-calculations-2.js |
| money | 26992 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 26993 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 26995 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 26995 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 26996 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 26998 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27000 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27001 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27004 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27008 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27008 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27010 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27011 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27012 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27014 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27016 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27029 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27035 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27038 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27039 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27043 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27104 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27114 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27124 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27227 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27302 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27352 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27425 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27465 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27470 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27476 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27534 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27541 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27543 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27563 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27564 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27565 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27567 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27570 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27571 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27617 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27632 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27636 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27642 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27648 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27694 | 1 | — | 0450-conversion.js |
| fuelFrom | 27695 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27698 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27717 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27719 | 5 | — | 0460-statistics-1.js |
| statNum | 27725 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27740 | 5 | — | 0460-statistics-1.js |
| statVal | 27749 | 4 | — | 0460-statistics-1.js |
| statPlain | 27760 | 16 | — | 0460-statistics-1.js |
| statTextTo | 27781 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 27793 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 27804 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 27817 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 27824 | 4 | — | 0460-statistics-1.js |
| statMedian | 27834 | 1 | — | 0460-statistics-1.js |
| statSum | 27838 | 5 | — | 0460-statistics-1.js |
| statOne | 27844 | 17 | — | 0460-statistics-1.js |
| allSame | 27864 | 1 | — | 0460-statistics-1.js |
| statLine | 27867 | 17 | — | 0460-statistics-1.js |
| statR2 | 27886 | 10 | — | 0460-statistics-1.js |
| statModels | 27897 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28016 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28026 | 14 | — | 0460-statistics-1.js |
| slipKey | 28068 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28070 | 155 | — | 0460-statistics-1.js |
| importDecode | 28240 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28257 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28278 | 7 | — | 0460-statistics-1.js |
| importParse | 28286 | 33 | — | 0460-statistics-1.js |
| importFailText | 28319 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28330 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28345 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28420 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28444 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28450 | 2 | — | 0460-statistics-1.js |
| noteWord | 28453 | 1 | — | 0460-statistics-1.js |
| noteUses | 28455 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28464 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29115 | 9 | — | 0460-statistics-1.js |
| DISTS | 29125 | 7 | — | 0460-statistics-1.js |
| distCheck | 29134 | 7 | — | 0460-statistics-1.js |
| distPdf | 29142 | 14 | — | 0460-statistics-1.js |
| distMoments | 29174 | 7 | — | 0470-statistics-2.js |
| distRange | 29181 | 8 | — | 0470-statistics-2.js |
| distExpr | 29195 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29212 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29255 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29283 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29299 | 8 | — | 0470-statistics-2.js |
| tickNum | 29307 | 1 | — | 0470-statistics-2.js |
| binStep | 29311 | 10 | — | 0470-statistics-2.js |
| statPoly | 29322 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29343 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29345 | 1 | — | 0470-statistics-2.js |
| statsWith | 29349 | 6 | — | 0470-statistics-2.js |
| openStatsTool | 29355 | 700 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30055 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30418 | 1 | — | 0480-tools-1.js |
| toolMatches | 30419 | 6 | — | 0480-tools-1.js |
| toolTexts | 30430 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30443 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30452 | 4 | — | 0480-tools-1.js |
| toolMoment | 30461 | 1 | — | 0480-tools-1.js |
| toolCopy | 30462 | 1 | — | 0480-tools-1.js |
| toolKeep | 30463 | 1 | — | 0480-tools-1.js |
| toolMemo | 30465 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30466 | 1 | — | 0480-tools-1.js |
| itApi | 30467 | 8 | — | 0480-tools-1.js |
| loadCAD | 30476 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30482 | 4 | — | 0480-tools-1.js |
| cadApi | 30486 | 12 | — | 0480-tools-1.js |
| openCAD | 30498 | 4 | — | 0480-tools-1.js |
| pickCad | 30504 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 30529 | 8 | — | 0480-tools-1.js |
| cadArrived | 30537 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30564 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30567 | 4 | — | 0480-tools-1.js |
| arApi | 30573 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30580 | 3 | — | 0480-tools-1.js |
| loadTech | 30586 | 4 | — | 0480-tools-1.js |
| jsonOf | 30590 | 1 | — | 0480-tools-1.js |
| techApi | 30591 | 23 | — | 0480-tools-1.js |
| openTech | 30614 | 3 | — | 0480-tools-1.js |
| addToolLine | 30619 | 11 | histPinned | 0480-tools-1.js |
| openToolLine | 30630 | 1 | — | 0480-tools-1.js |
| itKindOf | 30635 | 15 | — | 0480-tools-1.js |
| itWork | 30650 | 4 | — | 0480-tools-1.js |
| itPreview | 30655 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 30663 | 6 | — | 0480-tools-1.js |
| updateItBand | 30672 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30688 | 3 | — | 0480-tools-1.js |
| useTool | 30691 | 11 | — | 0480-tools-1.js |
| toolRow | 30702 | 5 | — | 0480-tools-1.js |
| openTools | 30707 | 34 | — | 0480-tools-1.js |
| PH_CATS | 30750 | 2 | — | 0480-tools-1.js |
| PV | 30753 | 23 | — | 0480-tools-1.js |
| PHYS | 30778 | 144 | — | 0480-tools-1.js |
| sigDigits | 30923 | 8 | — | 0480-tools-1.js |
| sigRound | 30933 | 13 | — | 0480-tools-1.js |
| unitShow | 30947 | 1 | — | 0480-tools-1.js |
| supNum | 30948 | 1 | — | 0480-tools-1.js |
| unitDim | 30951 | 8 | — | 0480-tools-1.js |
| physValue | 30961 | 11 | — | 0480-tools-1.js |
| physParse | 30973 | 6 | — | 0480-tools-1.js |
| physSolve | 30980 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31020 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31217 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31218 | 1 | — | 0480-tools-1.js |
| prRng | 31221 | 5 | — | 0480-tools-1.js |
| prGcd | 31226 | 1 | — | 0480-tools-1.js |
| prQ | 31227 | 1 | — | 0480-tools-1.js |
| prQtext | 31228 | 1 | — | 0480-tools-1.js |
| prPoly | 31231 | 9 | — | 0480-tools-1.js |
| prMake | 31241 | 75 | — | 0480-tools-1.js |
| prSteps | 31317 | 1 | — | 0480-tools-1.js |
| prAsk | 31318 | 6 | — | 0480-tools-1.js |
| prAnswer | 31325 | 8 | — | 0480-tools-1.js |
| prParts | 31334 | 7 | — | 0480-tools-1.js |
| prJudge | 31342 | 23 | — | 0480-tools-1.js |
| prHint | 31366 | 11 | — | 0480-tools-1.js |
| prRedo | 31377 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31378 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31379 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31383 | 2 | — | 0480-tools-1.js |
| prIsIT | 31385 | 1 | — | 0480-tools-1.js |
| prSub | 31386 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31387 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31388 | 76 | — | 0480-tools-1.js |
| prAskIT | 31464 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31490 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 31502 | 18 | — | 0480-tools-1.js |
| prHintIT | 31521 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31549 | 32 | — | 0480-tools-1.js |
| itGoName | 31697 | 6 | — | 0490-tools-2.js |
| itGo | 31703 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31708 | 23 | — | 0490-tools-2.js |
| openITIndex | 31731 | 12 | — | 0490-tools-2.js |
| prPrintPage | 31745 | 13 | — | 0490-tools-2.js |
| prPrint | 31758 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 31768 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 31878 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 31962 | 1 | — | 0490-tools-2.js |
| cardOf | 31971 | 1 | — | 0490-tools-2.js |
| levelName | 31972 | 1 | — | 0490-tools-2.js |
| openLearn | 31973 | 30 | — | 0490-tools-2.js |
| cardGraph | 32004 | 34 | — | 0490-tools-2.js |
| cardExample | 32041 | 18 | — | 0490-tools-2.js |
| cardSection | 32059 | 1 | — | 0490-tools-2.js |
| symLearned | 32076 | 1 | — | 0490-tools-2.js |
| symDictInto | 32077 | 26 | — | 0490-tools-2.js |
| symExample | 32105 | 5 | — | 0490-tools-2.js |
| symSlider | 32111 | 25 | — | 0490-tools-2.js |
| openSymCard | 32137 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32164 | 33 | — | 0490-tools-2.js |
| openCard | 32198 | 34 | — | 0490-tools-2.js |
| autoArgs | 32233 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32243 | 27 | — | 0490-tools-2.js |
| keyWhere | 32274 | 8 | — | 0490-tools-2.js |
| howShown | 32282 | 1 | — | 0490-tools-2.js |
| howGo | 32283 | 1 | — | 0490-tools-2.js |
| howRow | 32284 | 9 | — | 0490-tools-2.js |
| cardForLine | 32294 | 24 | — | 0490-tools-2.js |
| cardKeys | 32319 | 1 | — | 0490-tools-2.js |
| cardHow | 32324 | 7 | — | 0490-tools-2.js |
| lsE | 32332 | 1 | — | 0490-tools-2.js |
| lsS | 32333 | 1 | — | 0490-tools-2.js |
| lessonFill | 32344 | 10 | — | 0490-tools-2.js |
| prHow | 32355 | 1 | — | 0490-tools-2.js |
| unitSheet | 32358 | 10 | — | 0490-tools-2.js |
| newestLine | 32371 | 1 | — | 0490-tools-2.js |
| openToolId | 32372 | 1 | — | 0490-tools-2.js |
| open3dTry | 32373 | 7 | — | 0490-tools-2.js |
| needLine | 32380 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32381 | 36 | — | 0490-tools-2.js |
| openAppCard | 32417 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32436 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32441 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32449 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 32461 | 8 | — | 0500-lists.js |
| openLists | 32469 | 6 | — | 0500-lists.js |
| recalcWithDigits | 32479 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 32536 | 2 | — | 0510-result-actions.js |
| copyActs | 32538 | 1 | — | 0510-result-actions.js |
| valueSheet | 32539 | 6 | — | 0510-result-actions.js |
| resultSheet | 32547 | 12 | — | 0510-result-actions.js |
| shownToEngine | 32561 | 7 | — | 0510-result-actions.js |
| keepResult | 32573 | 43 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 32738 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 32940 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 32973 | 10 | — | 0520-settings.js |
| fitBar | 32987 | 8 | — | 0520-settings.js |
| setPrecisionNow | 32998 | 10 | — | 0520-settings.js |
| precisionSheet | 33009 | 14 | — | 0520-settings.js |
| cycle | 33023 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33049 | 5 | — | 0530-about.js |
| shareApp | 33055 | 6 | — | 0530-about.js |
| sendFeedback | 33063 | 9 | — | 0530-about.js |
| openAbout | 33072 | 51 | — | 0530-about.js |
| loadLicenses | 33124 | 10 | — | 0530-about.js |
| openLicenses | 33134 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33164 | 1 | — | 0540-pro.js |
| proPrompt | 33170 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33207 | 5 | — | 0540-pro.js |
| openTerms | 33215 | 1 | — | 0540-pro.js |
| cautionLine | 33221 | 4 | — | 0540-pro.js |
| joinSentences | 33226 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33231 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33243 | 1 | — | 0540-pro.js |
| PRO_LINE | 33245 | 24 | — | 0540-pro.js |
| PRO_INFO | 33270 | 32 | — | 0540-pro.js |
| proFeatures | 33306 | 7 | — | 0540-pro.js |
| proIco | 33336 | 6 | — | 0540-pro.js |
| freeFeatures | 33343 | 6 | — | 0540-pro.js |
| openPro | 33349 | 7 | — | 0540-pro.js |
| proStrip | 33360 | 18 | — | 0540-pro.js |
| fillPro | 33378 | 78 | — | 0540-pro.js |
| buyPro | 33456 | 4 | — | 0540-pro.js |
| restorePro | 33460 | 5 | — | 0540-pro.js |
| proChanged | 33466 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 33482 | 30 | — | 0550-export.js |
| plainNumber | 33513 | 5 | — | 0550-export.js |
| clearHistImport | 33526 | 4 | histImport | 0550-export.js |
| importHistory | 33530 | 6 | histImport | 0550-export.js |
| fitFormOk | 33550 | 1 | — | 0550-export.js |
| histArith | 33551 | 16 | — | 0550-export.js |
| histValueOk | 33567 | 1 | — | 0550-export.js |
| histDec | 33575 | 1 | — | 0550-export.js |
| histKindCell | 33581 | 1 | — | 0550-export.js |
| histSolFits | 33587 | 7 | — | 0550-export.js |
| histValueFits | 33597 | 14 | — | 0550-export.js |
| histToolFromFile | 33615 | 15 | — | 0550-export.js |
| histKeyExpr | 33631 | 1 | — | 0550-export.js |
| histFromComma | 33633 | 7 | — | 0550-export.js |
| histFromFile | 33644 | 6 | — | 0550-export.js |
| histExprFromFile | 33653 | 4 | — | 0550-export.js |
| histMinute | 33659 | 1 | — | 0550-export.js |
| histFileSame | 33672 | 21 | — | 0550-export.js |
| histAnswerKey | 33696 | 6 | — | 0550-export.js |
| histSameLine | 33702 | 7 | — | 0550-export.js |
| renumberRead | 33713 | 12 | histNo | 0550-export.js |
| histTimeFromFile | 33726 | 6 | — | 0550-export.js |
| parseHistoryFile | 33733 | 66 | — | 0550-export.js |
| histCsvKey | 33806 | 1 | — | 0550-export.js |
| readHistoryFile | 33815 | 66 | histPinned | 0550-export.js |
| historyFileText | 33885 | 1 | — | 0550-export.js |
| exportHistory | 33888 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 33919 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 33924 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 33932 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 33942 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 33948 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 33957 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 33975 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34005 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34028 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34035 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34070 | 7 | — | 0570-back-pause.js |
| resetKeys | 34081 | 20 | — | 0570-back-pause.js |
| resetSheet | 34101 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34126 | 12 | — | 0570-back-pause.js |
| undoReady | 34140 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34144 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34146 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34149 | 7 | — | 0570-back-pause.js |
| resetAll | 34156 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34186 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34192 | 10 | — | 0570-back-pause.js |
| resetUndo | 34202 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34262 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34271 | 9 | — | 0570-back-pause.js |
| plainObj | 34280 | 1 | — | 0570-back-pause.js |
| nameOk | 34282 | 1 | — | 0570-back-pause.js |
| textOk | 34283 | 1 | — | 0570-back-pause.js |
| defVarOk | 34284 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34285 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34288 | 2 | — | 0570-back-pause.js |
| backupValue | 34291 | 50 | — | 0570-back-pause.js |
| backupCheck | 34344 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 34393 | 4 | — | 0570-back-pause.js |
| utf8Size | 34418 | 10 | — | 0570-back-pause.js |
| megabytes | 34428 | 1 | — | 0570-back-pause.js |
| groupedInt | 34429 | 1 | — | 0570-back-pause.js |
| backupOver | 34431 | 35 | — | 0570-back-pause.js |
| backupData | 34467 | 23 | — | 0570-back-pause.js |
| backupExport | 34490 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 34527 | 12 | — | 0570-back-pause.js |
| backupImportPick | 34541 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 34559 | 13 | — | 0570-back-pause.js |
| backupArrived | 34573 | 7 | — | 0570-back-pause.js |
| backupSheet | 34581 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 34611 | 12 | — | 0570-back-pause.js |
| backupApply | 34623 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 34671 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 34672 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 34705 | 3 | — | 0580-boot.js |
| activeSkin | 34708 | 1 | — | 0580-boot.js |
| skinFace | 34710 | 6 | — | 0580-boot.js |
| openSettingAt | 34717 | 8 | — | 0580-boot.js |
| openThemes | 34726 | 5 | — | 0580-boot.js |
| closeSkinTip | 34736 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 34737 | 21 | skinTip | 0580-boot.js |
| tellBars | 34761 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 34771 | 7 | — | 0580-boot.js |
| addKeyHint | 34779 | 4 | — | 0580-boot.js |
| syncKeyHints | 34783 | 6 | — | 0580-boot.js |
| fitKeyHints | 34791 | 13 | — | 0580-boot.js |
| applyTheme | 34805 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 34836 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 34860 | 20 | — | 0580-boot.js |
| chooseLanguage | 34883 | 5 | — | 0580-boot.js |
| langAutoLabel | 34889 | 5 | — | 0580-boot.js |
| langAutoNote | 34894 | 1 | — | 0580-boot.js |
| setLanguage | 34895 | 25 | — | 0580-boot.js |
| boot | 34944 | 28 | — | 0580-boot.js |
| startupMark | 34977 | 8 | — | 0580-boot.js |
| startEngine | 34985 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |

# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,175、ページの関数の一番上の関数 1,543、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21893 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29448 | 700 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28557 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23266 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21637 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4854 | 249 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26417 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24683 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15493 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 32835 | 202 | settings | 0520-settings.js |
| liquidPaint | 20723 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 23903 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8394 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 31115 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19717 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12736 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 18056 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15716 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18813 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20515 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30148 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28163 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 24988 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 30873 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16279 | 141 | volume (3D graph) | 0260-volume.js |
| applyHistEdit | 10600 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| buildRevolution | 15240 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 14996 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13372 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20189 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10748 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1333 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2323 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26647 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1231 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10127 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1340 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1829 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2064 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25160 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7553 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2288 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25266 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28436 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1337 | 45 | 2 | keepLine, releaseKept |
| histSel | 1313 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1342 | 7 | 2 | liveCell, liveCellOff |
| page | 1624 | 7 | 2 | setPage, settingsChanged |
| sugData | 11625 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 34803 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1313 | 4 | 2 | closeNews, showNews |
| fromBand | 1343 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4831 | 3 | 2 | commit, commitWork |
| stopping | 4831 | 3 | 2 | commit, commitWork |
| skinTip | 34868 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1313 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1342 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1413 | 2 | 2 | autoFold, foldKeys |
| refitT | 569 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 633 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1313 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1341 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4831 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11087 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11625 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11625 | 1 | 2 | keepLine, updateSuggest |
| histImport | 33620 | 1 | 2 | clearHistImport, importHistory |
| S | 601 | 79 | 1 | openSettings |
| NF | 672 | 45 | 1 | applyNumFmt |
| commaMode | 672 | 36 | 1 | applyNumFmt |
| engineReady | 2886 | 11 | 1 | startEngine |
| ansNos | 1248 | 8 | 1 | setAnsNos |
| PRO | 824 | 6 | 1 | proChanged |
| keysFolded | 1873 | 6 | 1 | foldKeys |
| dualKeys | 1829 | 5 | 1 | applyDualKeys |
| histTouching | 1356 | 4 | 1 | histTouchEnd |
| rpnKeys | 1782 | 4 | 1 | buildKeypad |
| digitsSeen | 25867 | 4 | 1 | digitsMark |
| histReveal | 1346 | 3 | 1 | revealHistLine |
| pinch | 1473 | 3 | 1 | bindPinch |
| olderJob | 7553 | 3 | 1 | renderHistory |
| engineName | 33136 | 3 | 1 | startEngine |
| toastTimer | 289 | 2 | 1 | toast |
| ansFromPage | 458 | 2 | 1 | setAnsFromPage |
| memory | 1315 | 2 | 1 | memOp |
| liveRes | 1341 | 2 | 1 | showPreview |
| progEl | 2001 | 2 | 1 | progBand |
| previewTimer | 2886 | 2 | 1 | exprChanged |
| busyTimer | 4831 | 2 | 1 | commitWork |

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
| normalizeExpr | 2871 | 5 | — | 0090-elements-2.js |
| normalizeField | 2876 | 7 | — | 0090-elements-2.js |
| noteField | 2893 | 9 | — | 0090-elements-2.js |
| stepField | 2902 | 13 | — | 0090-elements-2.js |
| syncTyping | 2917 | 1 | — | 0090-elements-2.js |
| exprChanged | 2918 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 2939 | 1 | — | 0090-elements-2.js |
| updateMathView | 2943 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 2973 | 8 | — | 0090-elements-2.js |
| mathMarks | 2984 | 9 | — | 0090-elements-2.js |
| naturalSource | 2996 | 8 | — | 0090-elements-2.js |
| revealAt | 3004 | 10 | — | 0090-elements-2.js |
| revealIn | 3015 | 5 | — | 0090-elements-2.js |
| inputNotes | 3049 | 72 | — | 0090-elements-2.js |
| withNotes | 3122 | 10 | — | 0090-elements-2.js |
| previewFor | 3134 | 25 | — | 0090-elements-2.js |
| runPreview | 3159 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3196 | 16 | — | 0090-elements-2.js |
| shownText | 3213 | 6 | — | 0090-elements-2.js |
| displayResult | 3219 | 6 | — | 0090-elements-2.js |
| copyResultText | 3227 | 5 | — | 0090-elements-2.js |
| latexOf | 3235 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3269 | 20 | — | 0090-elements-2.js |
| ungroupText | 3291 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3297 | 4 | — | 0090-elements-2.js |
| resultText | 3301 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3312 | 40 | — | 0090-elements-2.js |
| supText | 3365 | 1 | — | 0090-elements-2.js |
| topApprox | 3367 | 13 | — | 0090-elements-2.js |
| resultLines | 3381 | 7 | — | 0090-elements-2.js |
| hasUnits | 3389 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3394 | 7 | — | 0090-elements-2.js |
| numberNodes | 3404 | 41 | — | 0090-elements-2.js |
| plainInto | 3446 | 13 | — | 0090-elements-2.js |
| groupText | 3465 | 14 | — | 0090-elements-2.js |
| mathWords | 3483 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3547 | 8 | — | 0090-elements-2.js |
| mjLoad | 3561 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3581 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3618 | 7 | — | 0090-elements-2.js |
| showResult | 3625 | 20 | — | 0090-elements-2.js |
| fitLines | 3647 | 27 | — | 0090-elements-2.js |
| mathResult | 3680 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3820 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3821 | 6 | — | 0090-elements-2.js |
| endsOpen | 3828 | 1 | — | 0090-elements-2.js |
| localMessage | 3829 | 13 | — | 0090-elements-2.js |
| sayable | 3850 | 1 | — | 0090-elements-2.js |
| POLE | 3851 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3852 | 1 | — | 0090-elements-2.js |
| typedCall | 3854 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3865 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3878 | 1 | — | 0100-giac-1.js |
| casKind | 3879 | 15 | — | 0100-giac-1.js |
| casRuleForm | 3898 | 11 | — | 0100-giac-1.js |
| casUnsolved | 3910 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 3920 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 3930 | 10 | — | 0100-giac-1.js |
| casHint | 3942 | 13 | — | 0100-giac-1.js |
| casLoad | 3958 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 3962 | 9 | — | 0100-giac-1.js |
| casFailText | 3973 | 1 | — | 0100-giac-1.js |
| casPlain | 3980 | 1 | — | 0100-giac-1.js |
| casShownPlain | 3981 | 1 | — | 0100-giac-1.js |
| casPlainReply | 3986 | 6 | — | 0100-giac-1.js |
| casSame | 3993 | 5 | — | 0100-giac-1.js |
| casNum | 4014 | 6 | — | 0100-giac-1.js |
| casClose | 4022 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4027 | 1 | — | 0100-giac-1.js |
| listOf | 4028 | 1 | — | 0100-giac-1.js |
| casCheck | 4029 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4137 | 5 | — | 0100-giac-1.js |
| casDefinite | 4147 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4199 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4231 | 23 | — | 0100-giac-1.js |
| topSplit | 4255 | 9 | — | 0100-giac-1.js |
| casAngled | 4270 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4276 | 12 | — | 0100-giac-1.js |
| casTry | 4288 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4423 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4442 | 65 | — | 0100-giac-1.js |
| topArgs | 4508 | 10 | — | 0100-giac-1.js |
| engineForm | 4522 | 77 | — | 0100-giac-1.js |
| exactAgain | 4610 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4621 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4658 | 15 | — | 0100-giac-1.js |
| quantityName | 4673 | 1 | — | 0100-giac-1.js |
| dimText | 4675 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4687 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4692 | 25 | — | 0100-giac-1.js |
| showPreview | 4725 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4737 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4738 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4739 | 35 | — | 0100-giac-1.js |
| inchHint | 4777 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4788 | 1 | — | 0100-giac-1.js |
| symbolNote | 4791 | 20 | — | 0100-giac-1.js |
| inchNote | 4811 | 11 | — | 0100-giac-1.js |
| cutMessage | 4823 | 6 | — | 0100-giac-1.js |
| commit | 4842 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4854 | 249 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5118 | 1 | — | 0100-giac-1.js |
| keptStale | 5119 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5121 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5125 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5132 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5176 | 19 | — | 0100-giac-1.js |
| releaseKept | 5197 | 31 | kept | 0100-giac-1.js |
| keptCut | 5233 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5281 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5305 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5315 | 16 | — | 0100-giac-1.js |
| definitionMade | 5331 | 27 | — | 0100-giac-1.js |
| setInput | 5359 | 8 | — | 0100-giac-1.js |
| ansResolved | 5373 | 13 | — | 0110-giac-2.js |
| ansAgain | 5391 | 22 | ansLater | 0110-giac-2.js |
| announce | 5436 | 7 | — | 0110-giac-2.js |
| formBoxes | 5469 | 1 | — | 0110-giac-2.js |
| cfRow | 5471 | 1 | — | 0110-giac-2.js |
| cfCol | 5472 | 1 | — | 0110-giac-2.js |
| cfOp | 5473 | 1 | — | 0110-giac-2.js |
| cfBig | 5474 | 1 | — | 0110-giac-2.js |
| cfT | 5475 | 1 | — | 0110-giac-2.js |
| cfLbl | 5476 | 1 | — | 0110-giac-2.js |
| textWidth | 5576 | 1 | — | 0110-giac-2.js |
| cfTeX | 5578 | 1 | — | 0110-giac-2.js |
| renderTeX | 5579 | 4 | — | 0110-giac-2.js |
| scanBox | 5587 | 11 | — | 0110-giac-2.js |
| boxText | 5599 | 5 | — | 0110-giac-2.js |
| isName | 5604 | 1 | — | 0110-giac-2.js |
| asUnknown | 5607 | 5 | — | 0110-giac-2.js |
| formUnknown | 5615 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5617 | 9 | — | 0110-giac-2.js |
| formVar | 5627 | 5 | — | 0110-giac-2.js |
| formValue | 5632 | 10 | — | 0110-giac-2.js |
| eqNames | 5643 | 4 | — | 0110-giac-2.js |
| countEq | 5647 | 1 | — | 0110-giac-2.js |
| formProblems | 5649 | 36 | — | 0110-giac-2.js |
| formMissing | 5686 | 9 | — | 0110-giac-2.js |
| openForm | 5696 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5817 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5879 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5903 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 5953 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 5957 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 5992 | 7 | — | 0110-giac-2.js |
| showCellPos | 5999 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6004 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6032 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6042 | 1 | — | 0110-giac-2.js |
| buildEquations | 6043 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6077 | 2 | — | 0110-giac-2.js |
| removeEquation | 6079 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6090 | 6 | — | 0110-giac-2.js |
| eqSide | 6097 | 5 | — | 0110-giac-2.js |
| solveExpr | 6102 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6116 | 4 | — | 0110-giac-2.js |
| closeForm | 6120 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6132 | 4 | — | 0110-giac-2.js |
| focusBox | 6139 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6148 | 11 | — | 0110-giac-2.js |
| formEnter | 6162 | 17 | — | 0110-giac-2.js |
| formChanged | 6179 | 63 | — | 0110-giac-2.js |
| revealResult | 6246 | 14 | — | 0110-giac-2.js |
| formInsert | 6261 | 17 | — | 0110-giac-2.js |
| formCalculate | 6278 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6303 | 8 | — | 0110-giac-2.js |
| formRestore | 6311 | 8 | — | 0110-giac-2.js |
| formRemember | 6320 | 19 | — | 0110-giac-2.js |
| keepDraft | 6342 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6347 | 5 | — | 0110-giac-2.js |
| formStep | 6353 | 14 | — | 0110-giac-2.js |
| formClear | 6367 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6378 | 23 | — | 0110-giac-2.js |
| matrixCells | 6402 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6412 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6425 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6442 | 6 | — | 0110-giac-2.js |
| pasteValue | 6450 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6458 | 10 | — | 0110-giac-2.js |
| pastedValues | 6469 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6480 | 48 | — | 0110-giac-2.js |
| pastedExpr | 6535 | 8 | — | 0110-giac-2.js |
| pasteToHistory | 6543 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6572 | 27 | — | 0110-giac-2.js |
| parseBlock | 6599 | 17 | — | 0110-giac-2.js |
| formPaste | 6616 | 42 | — | 0110-giac-2.js |
| splitTop | 6660 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6671 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6714 | 8 | — | 0110-giac-2.js |
| hasX | 6728 | 1 | — | 0110-giac-2.js |
| hasVar | 6729 | 1 | — | 0110-giac-2.js |
| r6 | 6730 | 1 | — | 0110-giac-2.js |
| eqVars | 6731 | 4 | — | 0110-giac-2.js |
| formGraphable | 6735 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6755 | 11 | — | 0110-giac-2.js |
| around | 6766 | 1 | — | 0110-giac-2.js |
| pairText | 6767 | 1 | — | 0110-giac-2.js |
| formGraph | 6768 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6852 | 11 | — | 0120-giac-3.js |
| plotSystem | 6864 | 15 | — | 0120-giac-3.js |
| matrixRows | 6890 | 15 | — | 0120-giac-3.js |
| graphRoute | 6905 | 32 | — | 0120-giac-3.js |
| graphOf | 6937 | 23 | — | 0120-giac-3.js |
| graphLabel | 6961 | 2 | — | 0120-giac-3.js |
| plottable | 6968 | 3 | — | 0120-giac-3.js |
| updateNextBox | 6977 | 1 | — | 0120-giac-3.js |
| beforeClose | 6979 | 4 | — | 0120-giac-3.js |
| selectBox | 6985 | 17 | — | 0120-giac-3.js |
| firstPart | 7004 | 5 | — | 0120-giac-3.js |
| referenceParts | 7020 | 5 | — | 0120-giac-3.js |
| referenceText | 7025 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7026 | 1 | — | 0120-giac-3.js |
| lineRefs | 7027 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7028 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7050 | 18 | — | 0120-giac-3.js |
| insertText | 7071 | 7 | — | 0120-giac-3.js |
| wrapValue | 7078 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7092 | 7 | — | 0120-giac-3.js |
| roundHowText | 7100 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7106 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7131 | 4 | — | 0120-giac-3.js |
| halfUlp | 7136 | 5 | — | 0120-giac-3.js |
| applyUnc | 7143 | 9 | — | 0120-giac-3.js |
| settlePM | 7156 | 1 | — | 0120-giac-3.js |
| settleUnc | 7161 | 21 | — | 0120-giac-3.js |
| pmRight | 7200 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7201 | 1 | — | 0120-giac-3.js |
| lossKind | 7202 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7217 | 1 | — | 0120-giac-3.js |
| lossFound | 7220 | 17 | — | 0120-giac-3.js |
| settleLoss | 7239 | 31 | — | 0120-giac-3.js |
| lossPreview | 7272 | 6 | — | 0120-giac-3.js |
| decParts | 7280 | 6 | — | 0120-giac-3.js |
| sigDigits | 7287 | 1 | — | 0120-giac-3.js |
| roundSig | 7289 | 12 | — | 0120-giac-3.js |
| decAgree | 7302 | 7 | — | 0120-giac-3.js |
| curPrecision | 7310 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7314 | 1 | — | 0120-giac-3.js |
| ansBack | 7330 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7349 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7352 | 1 | — | 0120-giac-3.js |
| bigTried | 7353 | 1 | — | 0120-giac-3.js |
| hpGet | 7354 | 1 | — | 0120-giac-3.js |
| selUnc | 7358 | 5 | — | 0120-giac-3.js |
| lineUsable | 7364 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7366 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7370 | 5 | — | 0120-giac-3.js |
| refApprox | 7376 | 10 | — | 0120-giac-3.js |
| refineRefs | 7390 | 23 | — | 0120-giac-3.js |
| lineAgain | 7416 | 1 | — | 0120-giac-3.js |
| bigExact | 7417 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7459 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7471 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7477 | 4 | — | 0120-giac-3.js |
| insertResult | 7482 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7520 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7529 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7531 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7537 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7538 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7546 | 1 | — | 0120-giac-3.js |
| renderHistory | 7554 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7593 | 4 | — | 0120-giac-3.js |
| drawOlder | 7597 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7612 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7616 | 12 | — | 0120-giac-3.js |
| historyItem | 7629 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7692 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7718 | 16 | — | 0120-giac-3.js |
| oneItems | 7739 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7740 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7741 | 11 | — | 0120-giac-3.js |
| oneLines | 7752 | 14 | — | 0120-giac-3.js |
| edgeFade | 7768 | 6 | — | 0120-giac-3.js |
| fadeSel | 7778 | 1 | — | 0120-giac-3.js |
| fadesIn | 7779 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7792 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7801 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7827 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7878 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7879 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7887 | 32 | sheetResolve | 0120-giac-3.js |
| historyMenu | 7919 | 89 | — | 0120-giac-3.js |
| functionOfX | 8011 | 8 | — | 0120-giac-3.js |
| outerParens | 8020 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8039 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8098 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8108 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8118 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8131 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8135 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8147 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8158 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8161 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8181 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8187 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8188 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8195 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8222 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8242 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8352 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8394 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8583 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8648 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8680 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8700 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9812 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9824 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9847 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9850 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9854 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9871 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9872 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9884 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9895 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 9957 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 9996 | 114 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 10111 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10153 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10160 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10161 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10174 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10175 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10176 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10182 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10208 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10216 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10282 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10324 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10333 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10342 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10351 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10361 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10375 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10391 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10396 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10408 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10409 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10410 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10411 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10415 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10418 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10429 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10430 | 11 | — | 0150-a-line-of-the.js |
| editRefs | 10445 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10459 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10460 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10462 | 30 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10497 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10513 | 12 | — | 0150-a-line-of-the.js |
| isAnsNow | 10528 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10529 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10540 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10553 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10587 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10600 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10740 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10749 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10766 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10775 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10796 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10802 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10823 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10829 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10839 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10854 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10886 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10891 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 10930 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 10949 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 10993 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11060 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11068 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11088 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11093 | 14 | — | 0160-examples.js |
| runStarter | 11107 | 6 | nextOpts | 0160-examples.js |
| useExample | 11255 | 5 | — | 0160-examples.js |
| openExamples | 11260 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11294 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11329 | 7 | — | 0170-catalogs.js |
| catName | 11373 | 1 | — | 0170-catalogs.js |
| openCatalog | 11492 | 73 | — | 0170-catalogs.js |
| catalogRow | 11565 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11598 | 11 | — | 0170-catalogs.js |
| useItem | 11609 | 5 | — | 0170-catalogs.js |
| unitText | 11651 | 5 | — | 0170-catalogs.js |
| loadSugData | 11656 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11663 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11691 | 11 | — | 0170-catalogs.js |
| lookupUnit | 11702 | 15 | — | 0170-catalogs.js |
| unitsIn | 11719 | 14 | — | 0170-catalogs.js |
| unitNote | 11733 | 1 | — | 0170-catalogs.js |
| conversionChips | 11735 | 13 | — | 0170-catalogs.js |
| nameChips | 11750 | 40 | — | 0170-catalogs.js |
| unitCategory | 11791 | 4 | — | 0170-catalogs.js |
| showSuggest | 11795 | 11 | — | 0170-catalogs.js |
| applySuggest | 11807 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 11828 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11868 | 62 | — | 0170-catalogs.js |
| argContext | 11935 | 18 | — | 0170-catalogs.js |
| updateArgHint | 11953 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 11988 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12016 | 1 | — | 0180-plot.js |
| topParts | 12018 | 12 | — | 0180-plot.js |
| topEquals | 12031 | 9 | — | 0180-plot.js |
| lineItems | 12043 | 28 | — | 0180-plot.js |
| equal2dKey | 12075 | 1 | — | 0180-plot.js |
| equal2dFor | 12076 | 9 | — | 0180-plot.js |
| plotItems | 12085 | 7 | — | 0180-plot.js |
| boxKind | 12093 | 1 | — | 0180-plot.js |
| tRange | 12095 | 1 | — | 0180-plot.js |
| sampleCurve | 12097 | 27 | — | 0180-plot.js |
| marchCells | 12126 | 48 | — | 0180-plot.js |
| gridAxis | 12174 | 1 | — | 0180-plot.js |
| computeImplicit | 12176 | 45 | — | 0180-plot.js |
| implicitWindow | 12222 | 8 | — | 0180-plot.js |
| shownExpr | 12233 | 1 | — | 0180-plot.js |
| setItems | 12234 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12271 | 1 | — | 0190-sliders.js |
| sliderLetters | 12273 | 13 | — | 0190-sliders.js |
| withSliders | 12287 | 4 | — | 0190-sliders.js |
| sliderOf | 12294 | 9 | — | 0190-sliders.js |
| sliderSet | 12303 | 5 | — | 0190-sliders.js |
| sliderNum | 12309 | 5 | — | 0190-sliders.js |
| sliderValues | 12314 | 5 | — | 0190-sliders.js |
| sliderShown | 12319 | 1 | — | 0190-sliders.js |
| sliderBox | 12322 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12448 | 22 | — | 0190-sliders.js |
| sliderGif | 12472 | 39 | — | 0190-sliders.js |
| frameWithBand | 12512 | 12 | — | 0190-sliders.js |
| closedCurve | 12526 | 6 | — | 0190-sliders.js |
| selfCrossings | 12538 | 35 | — | 0190-sliders.js |
| crossesItself | 12573 | 38 | — | 0190-sliders.js |
| overlapShare | 12614 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12650 | 1 | — | 0190-sliders.js |
| curveValue | 12651 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12665 | 23 | — | 0190-sliders.js |
| computeCurves | 12688 | 9 | — | 0190-sliders.js |
| curvesBox | 12698 | 8 | — | 0190-sliders.js |
| drawCurves | 12706 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12726 | 10 | — | 0190-sliders.js |
| openPlot | 12736 | 174 | — | 0190-sliders.js |
| openPlotWith | 12918 | 30 | — | 0190-sliders.js |
| askEngine | 12954 | 4 | — | 0190-sliders.js |
| numValue | 12962 | 4 | — | 0190-sliders.js |
| exactText | 12967 | 4 | — | 0190-sliders.js |
| applyPending | 12972 | 35 | — | 0190-sliders.js |
| compute | 13007 | 84 | — | 0190-sliders.js |
| autoView | 13091 | 50 | — | 0190-sliders.js |
| ctlRoom | 13142 | 4 | — | 0190-sliders.js |
| withoutRoom | 13147 | 5 | — | 0190-sliders.js |
| gifRoom | 13153 | 5 | — | 0190-sliders.js |
| niceStep | 13158 | 6 | — | 0190-sliders.js |
| engineNum | 13165 | 3 | — | 0190-sliders.js |
| fmt | 13169 | 7 | — | 0190-sliders.js |
| gridValues | 13178 | 8 | — | 0190-sliders.js |
| viewOk | 13187 | 4 | — | 0190-sliders.js |
| draw | 13191 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13302 | 27 | — | 0190-sliders.js |
| shortValue | 13331 | 10 | — | 0190-sliders.js |
| zoom | 13341 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13372 | 134 | — | 0190-sliders.js |
| showPoint | 13506 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13532 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13578 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13579 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13584 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13600 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13604 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13605 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13620 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13646 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13653 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13668 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13709 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13713 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13714 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13716 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13725 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13736 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13747 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13758 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13782 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13795 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13816 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13823 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13830 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13849 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13867 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13869 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13882 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13909 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13911 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13916 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 13929 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 13937 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 13939 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 13958 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 13981 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 13987 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 13994 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14013 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14039 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14051 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14064 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14071 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14072 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14074 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14075 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14081 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14098 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14125 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14192 | 56 | — | 0230-area.js |
| syncAreaBox | 14249 | 8 | — | 0230-area.js |
| setAreaOpen | 14259 | 11 | — | 0230-area.js |
| revToggled | 14272 | 11 | — | 0230-area.js |
| revFailed | 14291 | 6 | — | 0230-area.js |
| revLit | 14297 | 1 | — | 0230-area.js |
| revTo3d | 14298 | 25 | — | 0230-area.js |
| revHint | 14325 | 5 | — | 0230-area.js |
| revReady | 14332 | 7 | — | 0230-area.js |
| buildShapes | 14343 | 27 | — | 0230-area.js |
| buildShapes2d | 14370 | 1 | — | 0230-area.js |
| drawShape2d | 14373 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14384 | 19 | — | 0230-area.js |
| areaG | 14403 | 1 | — | 0230-area.js |
| areaTyped | 14407 | 1 | — | 0230-area.js |
| areaPairChanged | 14408 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14475 | 16 | — | 0230-area.js |
| findCrossings | 14493 | 32 | — | 0230-area.js |
| niceNumber | 14527 | 14 | — | 0230-area.js |
| short | 14541 | 1 | — | 0230-area.js |
| numberPart | 14543 | 4 | — | 0230-area.js |
| splitRoots | 14548 | 8 | — | 0230-area.js |
| computeArea | 14559 | 9 | — | 0230-area.js |
| areaKey | 14569 | 4 | — | 0230-area.js |
| showAreaMode | 14573 | 7 | — | 0230-area.js |
| setAreaMode | 14580 | 11 | — | 0230-area.js |
| revealArea | 14592 | 9 | — | 0230-area.js |
| computeAreaOnly | 14602 | 72 | — | 0230-area.js |
| numberPartVec | 14674 | 1 | — | 0230-area.js |
| seriesY | 14677 | 11 | — | 0230-area.js |
| drawArea | 14688 | 88 | — | 0230-area.js |
| fmtK | 14777 | 5 | — | 0230-area.js |
| revState | 14783 | 4 | — | 0230-area.js |
| revUndoable | 14787 | 12 | — | 0230-area.js |
| revRestore | 14799 | 7 | — | 0230-area.js |
| revOpen | 14807 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14826 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14827 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14829 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14832 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14841 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14844 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14856 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14890 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14897 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14905 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 14925 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 14935 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 14939 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 14994 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 14996 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15134 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15161 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15240 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15382 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15414 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15427 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15443 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15444 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15446 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15458 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15471 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15478 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15482 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15493 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15699 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15716 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15882 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15900 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15903 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 15927 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 15947 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 15954 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 15979 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 15992 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16058 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16171 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16206 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16219 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16248 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16270 | 1 | — | 0260-volume.js |
| shapeTo3d | 16272 | 7 | — | 0260-volume.js |
| buildVolume3d | 16279 | 141 | — | 0260-volume.js |
| volumeAuto | 16422 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16434 | 5 | — | 0260-volume.js |
| drawSphere | 16441 | 25 | — | 0260-volume.js |
| clearVolume | 16467 | 8 | — | 0260-volume.js |
| setVolumeShade | 16477 | 14 | — | 0260-volume.js |
| solidNow | 16499 | 7 | — | 0260-volume.js |
| showSolidValues | 16506 | 17 | — | 0260-volume.js |
| solidRefresh | 16524 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16529 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16536 | 30 | — | 0260-volume.js |
| volumeSetup | 16567 | 10 | — | 0260-volume.js |
| realRegion | 16587 | 9 | — | 0260-volume.js |
| findRealRegion | 16596 | 58 | — | 0260-volume.js |
| signChanges | 16655 | 9 | — | 0260-volume.js |
| polar | 16664 | 1 | — | 0260-volume.js |
| regionExpr | 16667 | 6 | — | 0260-volume.js |
| regionNumeric | 16675 | 10 | — | 0260-volume.js |
| regionDigits | 16686 | 1 | — | 0260-volume.js |
| regionExact | 16692 | 1 | — | 0260-volume.js |
| regionIntegral | 16695 | 9 | — | 0260-volume.js |
| aboutValue | 16705 | 1 | — | 0260-volume.js |
| computeVolume | 16708 | 32 | — | 0260-volume.js |
| encOffer | 16743 | 9 | — | 0260-volume.js |
| computeSurface | 16754 | 64 | — | 0260-volume.js |
| encD | 16841 | 1 | — | 0260-volume.js |
| encGrid | 16843 | 5 | — | 0260-volume.js |
| encParts | 16849 | 22 | — | 0260-volume.js |
| encEdge | 16873 | 14 | — | 0260-volume.js |
| nearSimples | 16888 | 12 | — | 0260-volume.js |
| nearSimple | 16900 | 1 | — | 0260-volume.js |
| shiftSq | 16902 | 1 | — | 0260-volume.js |
| encValues | 16904 | 1 | — | 0260-volume.js |
| encRound | 16906 | 39 | — | 0260-volume.js |
| encRect | 16947 | 33 | — | 0260-volume.js |
| encSum | 16982 | 28 | — | 0260-volume.js |
| encNumeric | 17012 | 6 | — | 0260-volume.js |
| encText | 17019 | 12 | — | 0260-volume.js |
| encExpr | 17033 | 13 | — | 0260-volume.js |
| encIntegral | 17048 | 20 | — | 0260-volume.js |
| encRegion | 17071 | 34 | — | 0260-volume.js |
| computeEnclosed | 17106 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17195 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17196 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17210 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17227 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17229 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17328 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17400 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17417 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17417 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17419 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17426 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17441 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17449 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17455 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17489 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17499 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17510 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17594 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17600 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17618 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17691 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17693 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17702 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17727 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17758 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17824 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17844 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17857 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17868 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17869 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17875 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 17925 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 17926 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 17932 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 17956 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 17965 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 17996 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18003 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18006 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18013 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18031 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18035 | 13 | — | 0290-3d-plot-1.js |
| viridis | 18050 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18055 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18056 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 18231 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18244 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18294 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18302 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18318 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18352 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18370 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18371 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18378 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18384 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18396 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18401 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18416 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18435 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18456 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18506 | 10 | — | 0290-3d-plot-1.js |
| labText | 18517 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18520 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18521 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18532 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18547 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18552 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18571 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18586 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18615 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18617 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18619 | 1 | — | 0290-3d-plot-1.js |
| digits | 18621 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18631 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18635 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18642 | 29 | — | 0290-3d-plot-1.js |
| digText | 18672 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18681 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18683 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18685 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18689 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18701 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18781 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18790 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18806 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18813 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 18977 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19004 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19033 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19054 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19066 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19079 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19092 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19152 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19155 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19184 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19262 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19293 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19335 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19381 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19388 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19394 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19403 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19408 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19414 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19415 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19416 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19420 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19421 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19422 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19430 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19482 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19506 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19563 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19593 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19624 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19648 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19655 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19710 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19717 | 177 | — | 0300-3d-plot-2.js |
| matLook | 19928 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 19947 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 19990 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 19993 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 19994 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 19996 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20000 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20006 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20121 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20169 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20189 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20324 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20337 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20394 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20515 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20680 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20723 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 20923 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 20944 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 20946 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 20957 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 20976 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21007 | 1 | — | 0310-3d-plot-3.js |
| pp | 21009 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21012 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21019 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21029 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21036 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21074 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21114 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21122 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21129 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21159 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21161 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21168 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21185 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21199 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21274 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21389 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21459 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21488 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21541 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21566 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21625 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21637 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21889 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21893 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22676 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22689 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22710 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22741 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 22961 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 22962 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 22964 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 22973 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 22974 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 22976 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 22979 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 22980 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 22986 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 22997 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 22998 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23011 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23044 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23056 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23076 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23099 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23123 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23144 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23159 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23179 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23204 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23214 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23237 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23266 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23788 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23794 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23796 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 23815 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23873 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 23877 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 23883 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23891 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23903 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24103 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24106 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24109 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24110 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24111 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24137 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24144 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24156 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24165 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24185 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24208 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24214 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24218 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24237 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24275 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24319 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24353 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24355 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24356 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24362 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24364 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24376 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24389 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24401 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24412 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24431 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24444 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24466 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24473 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24485 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24490 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24535 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24563 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24578 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24615 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24683 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24892 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24917 | 14 | — | 0380-user-definitions.js |
| noteNames | 24932 | 10 | — | 0380-user-definitions.js |
| defineAgain | 24948 | 26 | — | 0380-user-definitions.js |
| renameDef | 24978 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 24987 | 1 | — | 0380-user-definitions.js |
| openDefs | 24988 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25135 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25143 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25161 | 9 | — | 0390-exchange-rates.js |
| openRates | 25170 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25204 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 25211 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25222 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25232 | 16 | — | 0400-history-search-selection.js |
| openHistSelect | 25267 | 15 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25282 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25293 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25306 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25319 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25320 | 38 | selSeq | 0400-history-search-selection.js |
| answerNumber | 25361 | 12 | — | 0400-history-search-selection.js |
| valueNumber | 25374 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 25381 | 12 | — | 0400-history-search-selection.js |
| selMore | 25393 | 61 | — | 0400-history-search-selection.js |
| numbersTo | 25455 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25460 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25471 | 4 | — | 0400-history-search-selection.js |
| tableAnswer | 25475 | 10 | — | 0400-history-search-selection.js |
| tableExpr | 25488 | 5 | — | 0400-history-search-selection.js |
| copySelectedTable | 25493 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25518 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25543 | 12 | — | 0410-memory-keys.js |
| showMemory | 25555 | 4 | — | 0410-memory-keys.js |
| memOp | 25559 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25612 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25629 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25639 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25645 | 5 | — | 0420-what-is-new.js |
| closeNews | 25652 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25653 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25698 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25721 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25722 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25725 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25736 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25738 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25767 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25777 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25782 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25791 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25841 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 25843 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 25859 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 25868 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 25876 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 25893 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 25915 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 25933 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 25940 | 14 | — | 0430-display-digits-per-screen.js |
| seenExact | 25956 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 25959 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 25965 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 25974 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 25984 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 25995 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26018 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26039 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26040 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26054 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26060 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26066 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26081 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26185 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26192 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26220 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26226 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26235 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26242 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26251 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26256 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26261 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26262 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26263 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26272 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26277 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26288 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26295 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26319 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26322 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26339 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26370 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26377 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26380 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26383 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26387 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26398 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26417 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26632 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26650 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26652 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26660 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26663 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26672 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26679 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26686 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26714 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26715 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26719 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26731 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26745 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26807 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 26840 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 26929 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 26942 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 26975 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27038 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27040 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27076 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27083 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27085 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27086 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27088 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27088 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27089 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27091 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27093 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27094 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27097 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27101 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27101 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27103 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27104 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27105 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27107 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27109 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27122 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27128 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27131 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27132 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27136 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27197 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27207 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27217 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27320 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27395 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27445 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27518 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27558 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27563 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27569 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27627 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27634 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27636 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27656 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27657 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27658 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27660 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27663 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27664 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27710 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27725 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27729 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27735 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27741 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27787 | 1 | — | 0450-conversion.js |
| fuelFrom | 27788 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27791 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27810 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27812 | 5 | — | 0460-statistics-1.js |
| statNum | 27818 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27833 | 5 | — | 0460-statistics-1.js |
| statVal | 27842 | 4 | — | 0460-statistics-1.js |
| statPlain | 27853 | 16 | — | 0460-statistics-1.js |
| statTextTo | 27874 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 27886 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 27897 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 27910 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 27917 | 4 | — | 0460-statistics-1.js |
| statMedian | 27927 | 1 | — | 0460-statistics-1.js |
| statSum | 27931 | 5 | — | 0460-statistics-1.js |
| statOne | 27937 | 17 | — | 0460-statistics-1.js |
| allSame | 27957 | 1 | — | 0460-statistics-1.js |
| statLine | 27960 | 17 | — | 0460-statistics-1.js |
| statR2 | 27979 | 10 | — | 0460-statistics-1.js |
| statModels | 27990 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28109 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28119 | 14 | — | 0460-statistics-1.js |
| slipKey | 28161 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28163 | 155 | — | 0460-statistics-1.js |
| importDecode | 28333 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28350 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28371 | 7 | — | 0460-statistics-1.js |
| importParse | 28379 | 33 | — | 0460-statistics-1.js |
| importFailText | 28412 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28423 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28438 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28513 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28537 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28543 | 2 | — | 0460-statistics-1.js |
| noteWord | 28546 | 1 | — | 0460-statistics-1.js |
| noteUses | 28548 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28557 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29208 | 9 | — | 0460-statistics-1.js |
| DISTS | 29218 | 7 | — | 0460-statistics-1.js |
| distCheck | 29227 | 7 | — | 0460-statistics-1.js |
| distPdf | 29235 | 14 | — | 0460-statistics-1.js |
| distMoments | 29267 | 7 | — | 0470-statistics-2.js |
| distRange | 29274 | 8 | — | 0470-statistics-2.js |
| distExpr | 29288 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29305 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29348 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29376 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29392 | 8 | — | 0470-statistics-2.js |
| tickNum | 29400 | 1 | — | 0470-statistics-2.js |
| binStep | 29404 | 10 | — | 0470-statistics-2.js |
| statPoly | 29415 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29436 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29438 | 1 | — | 0470-statistics-2.js |
| statsWith | 29442 | 6 | — | 0470-statistics-2.js |
| openStatsTool | 29448 | 700 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30148 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30511 | 1 | — | 0480-tools-1.js |
| toolMatches | 30512 | 6 | — | 0480-tools-1.js |
| toolTexts | 30523 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30536 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30545 | 4 | — | 0480-tools-1.js |
| toolMoment | 30554 | 1 | — | 0480-tools-1.js |
| toolCopy | 30555 | 1 | — | 0480-tools-1.js |
| toolKeep | 30556 | 1 | — | 0480-tools-1.js |
| toolMemo | 30558 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30559 | 1 | — | 0480-tools-1.js |
| itApi | 30560 | 8 | — | 0480-tools-1.js |
| loadCAD | 30569 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30575 | 4 | — | 0480-tools-1.js |
| cadApi | 30579 | 12 | — | 0480-tools-1.js |
| openCAD | 30591 | 4 | — | 0480-tools-1.js |
| pickCad | 30597 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 30622 | 8 | — | 0480-tools-1.js |
| cadArrived | 30630 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30657 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30660 | 4 | — | 0480-tools-1.js |
| arApi | 30666 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30673 | 3 | — | 0480-tools-1.js |
| loadTech | 30679 | 4 | — | 0480-tools-1.js |
| jsonOf | 30683 | 1 | — | 0480-tools-1.js |
| techApi | 30684 | 23 | — | 0480-tools-1.js |
| openTech | 30707 | 3 | — | 0480-tools-1.js |
| addToolLine | 30712 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 30725 | 1 | — | 0480-tools-1.js |
| itKindOf | 30730 | 15 | — | 0480-tools-1.js |
| itWork | 30745 | 4 | — | 0480-tools-1.js |
| itPreview | 30750 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 30758 | 6 | — | 0480-tools-1.js |
| updateItBand | 30767 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30783 | 3 | — | 0480-tools-1.js |
| useTool | 30786 | 11 | — | 0480-tools-1.js |
| toolRow | 30797 | 5 | — | 0480-tools-1.js |
| openTools | 30802 | 34 | — | 0480-tools-1.js |
| PH_CATS | 30845 | 2 | — | 0480-tools-1.js |
| PV | 30848 | 23 | — | 0480-tools-1.js |
| PHYS | 30873 | 144 | — | 0480-tools-1.js |
| sigDigits | 31018 | 8 | — | 0480-tools-1.js |
| sigRound | 31028 | 13 | — | 0480-tools-1.js |
| unitShow | 31042 | 1 | — | 0480-tools-1.js |
| supNum | 31043 | 1 | — | 0480-tools-1.js |
| unitDim | 31046 | 8 | — | 0480-tools-1.js |
| physValue | 31056 | 11 | — | 0480-tools-1.js |
| physParse | 31068 | 6 | — | 0480-tools-1.js |
| physSolve | 31075 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31115 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31312 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31313 | 1 | — | 0480-tools-1.js |
| prRng | 31316 | 5 | — | 0480-tools-1.js |
| prGcd | 31321 | 1 | — | 0480-tools-1.js |
| prQ | 31322 | 1 | — | 0480-tools-1.js |
| prQtext | 31323 | 1 | — | 0480-tools-1.js |
| prPoly | 31326 | 9 | — | 0480-tools-1.js |
| prMake | 31336 | 75 | — | 0480-tools-1.js |
| prSteps | 31412 | 1 | — | 0480-tools-1.js |
| prAsk | 31413 | 6 | — | 0480-tools-1.js |
| prAnswer | 31420 | 8 | — | 0480-tools-1.js |
| prParts | 31429 | 7 | — | 0480-tools-1.js |
| prJudge | 31437 | 23 | — | 0480-tools-1.js |
| prHint | 31461 | 11 | — | 0480-tools-1.js |
| prRedo | 31472 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31473 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31474 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31478 | 2 | — | 0480-tools-1.js |
| prIsIT | 31480 | 1 | — | 0480-tools-1.js |
| prSub | 31481 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31482 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31483 | 76 | — | 0480-tools-1.js |
| prAskIT | 31559 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31585 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 31597 | 18 | — | 0480-tools-1.js |
| prHintIT | 31616 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31644 | 32 | — | 0480-tools-1.js |
| itGoName | 31792 | 6 | — | 0490-tools-2.js |
| itGo | 31798 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31803 | 23 | — | 0490-tools-2.js |
| openITIndex | 31826 | 12 | — | 0490-tools-2.js |
| prPrintPage | 31840 | 13 | — | 0490-tools-2.js |
| prPrint | 31853 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 31863 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 31973 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32057 | 1 | — | 0490-tools-2.js |
| cardOf | 32066 | 1 | — | 0490-tools-2.js |
| levelName | 32067 | 1 | — | 0490-tools-2.js |
| openLearn | 32068 | 30 | — | 0490-tools-2.js |
| cardGraph | 32099 | 34 | — | 0490-tools-2.js |
| cardExample | 32136 | 18 | — | 0490-tools-2.js |
| cardSection | 32154 | 1 | — | 0490-tools-2.js |
| symLearned | 32171 | 1 | — | 0490-tools-2.js |
| symDictInto | 32172 | 26 | — | 0490-tools-2.js |
| symExample | 32200 | 5 | — | 0490-tools-2.js |
| symSlider | 32206 | 25 | — | 0490-tools-2.js |
| openSymCard | 32232 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32259 | 33 | — | 0490-tools-2.js |
| openCard | 32293 | 34 | — | 0490-tools-2.js |
| autoArgs | 32328 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32338 | 27 | — | 0490-tools-2.js |
| keyWhere | 32369 | 8 | — | 0490-tools-2.js |
| howShown | 32377 | 1 | — | 0490-tools-2.js |
| howGo | 32378 | 1 | — | 0490-tools-2.js |
| howRow | 32379 | 9 | — | 0490-tools-2.js |
| cardForLine | 32389 | 24 | — | 0490-tools-2.js |
| cardKeys | 32414 | 1 | — | 0490-tools-2.js |
| cardHow | 32419 | 7 | — | 0490-tools-2.js |
| lsE | 32427 | 1 | — | 0490-tools-2.js |
| lsS | 32428 | 1 | — | 0490-tools-2.js |
| lessonFill | 32439 | 10 | — | 0490-tools-2.js |
| prHow | 32450 | 1 | — | 0490-tools-2.js |
| unitSheet | 32453 | 10 | — | 0490-tools-2.js |
| newestLine | 32466 | 1 | — | 0490-tools-2.js |
| openToolId | 32467 | 1 | — | 0490-tools-2.js |
| open3dTry | 32468 | 7 | — | 0490-tools-2.js |
| needLine | 32475 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32476 | 36 | — | 0490-tools-2.js |
| openAppCard | 32512 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32531 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32536 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32544 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 32556 | 8 | — | 0500-lists.js |
| openLists | 32564 | 6 | — | 0500-lists.js |
| recalcWithDigits | 32574 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 32631 | 2 | — | 0510-result-actions.js |
| copyActs | 32633 | 1 | — | 0510-result-actions.js |
| valueSheet | 32634 | 6 | — | 0510-result-actions.js |
| resultSheet | 32642 | 12 | — | 0510-result-actions.js |
| shownToEngine | 32656 | 7 | — | 0510-result-actions.js |
| keepResult | 32668 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 32835 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33037 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33070 | 10 | — | 0520-settings.js |
| fitBar | 33084 | 8 | — | 0520-settings.js |
| setPrecisionNow | 33095 | 10 | — | 0520-settings.js |
| precisionSheet | 33106 | 14 | — | 0520-settings.js |
| cycle | 33120 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33146 | 5 | — | 0530-about.js |
| shareApp | 33152 | 6 | — | 0530-about.js |
| sendFeedback | 33160 | 9 | — | 0530-about.js |
| openAbout | 33169 | 51 | — | 0530-about.js |
| loadLicenses | 33221 | 10 | — | 0530-about.js |
| openLicenses | 33231 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33261 | 1 | — | 0540-pro.js |
| proPrompt | 33267 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33304 | 5 | — | 0540-pro.js |
| openTerms | 33312 | 1 | — | 0540-pro.js |
| cautionLine | 33318 | 4 | — | 0540-pro.js |
| joinSentences | 33323 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33328 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33340 | 1 | — | 0540-pro.js |
| PRO_LINE | 33342 | 24 | — | 0540-pro.js |
| PRO_INFO | 33367 | 32 | — | 0540-pro.js |
| proFeatures | 33403 | 7 | — | 0540-pro.js |
| proIco | 33433 | 6 | — | 0540-pro.js |
| freeFeatures | 33440 | 6 | — | 0540-pro.js |
| openPro | 33446 | 7 | — | 0540-pro.js |
| proStrip | 33457 | 18 | — | 0540-pro.js |
| fillPro | 33475 | 78 | — | 0540-pro.js |
| buyPro | 33553 | 4 | — | 0540-pro.js |
| restorePro | 33557 | 5 | — | 0540-pro.js |
| proChanged | 33563 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 33579 | 30 | — | 0550-export.js |
| plainNumber | 33610 | 5 | — | 0550-export.js |
| clearHistImport | 33623 | 4 | histImport | 0550-export.js |
| importHistory | 33627 | 6 | histImport | 0550-export.js |
| csvContext | 33648 | 6 | — | 0550-export.js |
| readContext | 33654 | 13 | — | 0550-export.js |
| mapSnapshot | 33667 | 1 | — | 0550-export.js |
| fitFormOk | 33672 | 1 | — | 0550-export.js |
| histArith | 33673 | 16 | — | 0550-export.js |
| histValueOk | 33689 | 1 | — | 0550-export.js |
| histDec | 33697 | 1 | — | 0550-export.js |
| histKindCell | 33703 | 1 | — | 0550-export.js |
| histSolFits | 33709 | 7 | — | 0550-export.js |
| histValueFits | 33719 | 14 | — | 0550-export.js |
| histToolFromFile | 33737 | 15 | — | 0550-export.js |
| histKeyExpr | 33753 | 1 | — | 0550-export.js |
| histFromComma | 33755 | 7 | — | 0550-export.js |
| histFromFile | 33766 | 6 | — | 0550-export.js |
| histExprFromFile | 33775 | 4 | — | 0550-export.js |
| histMinute | 33781 | 1 | — | 0550-export.js |
| histFileSame | 33794 | 24 | — | 0550-export.js |
| histAnswerKey | 33821 | 6 | — | 0550-export.js |
| histSameLine | 33827 | 7 | — | 0550-export.js |
| renumberRead | 33838 | 13 | histNo | 0550-export.js |
| histTimeFromFile | 33852 | 6 | — | 0550-export.js |
| parseHistoryFile | 33859 | 69 | — | 0550-export.js |
| histCsvKey | 33935 | 1 | — | 0550-export.js |
| readHistoryFile | 33944 | 69 | histPinned | 0550-export.js |
| historyFileText | 34017 | 1 | — | 0550-export.js |
| exportHistory | 34020 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34051 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34056 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34064 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34074 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34080 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34089 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34107 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34137 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34160 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34167 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34202 | 7 | — | 0570-back-pause.js |
| resetKeys | 34213 | 20 | — | 0570-back-pause.js |
| resetSheet | 34233 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34258 | 12 | — | 0570-back-pause.js |
| undoReady | 34272 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34276 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34278 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34281 | 7 | — | 0570-back-pause.js |
| resetAll | 34288 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34318 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34324 | 10 | — | 0570-back-pause.js |
| resetUndo | 34334 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34394 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34403 | 9 | — | 0570-back-pause.js |
| plainObj | 34412 | 1 | — | 0570-back-pause.js |
| nameOk | 34414 | 1 | — | 0570-back-pause.js |
| textOk | 34415 | 1 | — | 0570-back-pause.js |
| defVarOk | 34416 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34417 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34420 | 2 | — | 0570-back-pause.js |
| backupValue | 34423 | 51 | — | 0570-back-pause.js |
| backupCheck | 34477 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 34526 | 4 | — | 0570-back-pause.js |
| utf8Size | 34551 | 10 | — | 0570-back-pause.js |
| megabytes | 34561 | 1 | — | 0570-back-pause.js |
| groupedInt | 34562 | 1 | — | 0570-back-pause.js |
| backupOver | 34564 | 35 | — | 0570-back-pause.js |
| backupData | 34600 | 23 | — | 0570-back-pause.js |
| backupExport | 34623 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 34660 | 12 | — | 0570-back-pause.js |
| backupImportPick | 34674 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 34692 | 13 | — | 0570-back-pause.js |
| backupArrived | 34706 | 7 | — | 0570-back-pause.js |
| backupSheet | 34714 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 34744 | 12 | — | 0570-back-pause.js |
| backupApply | 34756 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 34804 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 34805 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 34838 | 3 | — | 0580-boot.js |
| activeSkin | 34841 | 1 | — | 0580-boot.js |
| skinFace | 34843 | 6 | — | 0580-boot.js |
| openSettingAt | 34850 | 8 | — | 0580-boot.js |
| openThemes | 34859 | 5 | — | 0580-boot.js |
| closeSkinTip | 34869 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 34870 | 21 | skinTip | 0580-boot.js |
| tellBars | 34894 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 34904 | 7 | — | 0580-boot.js |
| addKeyHint | 34912 | 4 | — | 0580-boot.js |
| syncKeyHints | 34916 | 6 | — | 0580-boot.js |
| fitKeyHints | 34924 | 13 | — | 0580-boot.js |
| applyTheme | 34938 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 34969 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 34993 | 20 | — | 0580-boot.js |
| chooseLanguage | 35016 | 5 | — | 0580-boot.js |
| langAutoLabel | 35022 | 5 | — | 0580-boot.js |
| langAutoNote | 35027 | 1 | — | 0580-boot.js |
| setLanguage | 35028 | 25 | — | 0580-boot.js |
| boot | 35077 | 28 | — | 0580-boot.js |
| startupMark | 35110 | 8 | — | 0580-boot.js |
| startEngine | 35118 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |

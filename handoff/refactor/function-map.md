# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 34,505、ページの関数の一番上の関数 1,510、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21581 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29021 | 700 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28147 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 22954 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21325 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4746 | 233 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26020 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24371 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15181 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 32247 | 198 | settings | 0520-settings.js |
| liquidPaint | 20411 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 23591 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8172 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 30681 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19405 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12424 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 17744 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15404 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18501 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20203 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 29721 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 27752 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 24652 | 148 | user definitions | 0380-user-definitions.js |
| PHYS | 30439 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 15967 | 141 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 14928 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 14684 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13060 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 19877 | 133 | 3D plot | 0300-3d-plot-2.js |
| casTry | 4182 | 130 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10431 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1306 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2254 | 19 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26250 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1205 | 13 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 9903 | 33 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1313 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1760 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 1995 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 24826 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7340 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2219 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 24932 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28025 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1310 | 44 | 2 | keepLine, releaseKept |
| histSel | 1286 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1315 | 7 | 2 | liveCell, liveCellOff |
| page | 1595 | 7 | 2 | setPage, settingsChanged |
| sugData | 11316 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 34133 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1286 | 4 | 2 | closeNews, showNews |
| fromBand | 1316 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4723 | 3 | 2 | commit, commitWork |
| skinTip | 34198 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1286 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1315 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1386 | 2 | 2 | autoFold, foldKeys |
| stopping | 4723 | 2 | 2 | commit, commitWork |
| refitT | 569 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 631 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1286 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1314 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4723 | 1 | 2 | commitWork, startEngine |
| nextOpts | 10762 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11316 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11316 | 1 | 2 | keepLine, updateSuggest |
| histImport | 33025 | 1 | 2 | clearHistImport, importHistory |
| S | 601 | 79 | 1 | openSettings |
| NF | 671 | 46 | 1 | applyNumFmt |
| commaMode | 671 | 36 | 1 | applyNumFmt |
| engineReady | 2778 | 11 | 1 | startEngine |
| ansNos | 1221 | 8 | 1 | setAnsNos |
| PRO | 822 | 6 | 1 | proChanged |
| keysFolded | 1804 | 6 | 1 | foldKeys |
| dualKeys | 1760 | 5 | 1 | applyDualKeys |
| histTouching | 1329 | 4 | 1 | histTouchEnd |
| rpnKeys | 1713 | 4 | 1 | buildKeypad |
| digitsSeen | 25485 | 4 | 1 | digitsMark |
| histReveal | 1319 | 3 | 1 | revealHistLine |
| pinch | 1446 | 3 | 1 | bindPinch |
| olderJob | 7340 | 3 | 1 | renderHistory |
| engineName | 32544 | 3 | 1 | startEngine |
| toastTimer | 289 | 2 | 1 | toast |
| ansFromPage | 458 | 2 | 1 | setAnsFromPage |
| memory | 1288 | 2 | 1 | memOp |
| liveRes | 1314 | 2 | 1 | showPreview |
| progEl | 1932 | 2 | 1 | progBand |
| previewTimer | 2778 | 2 | 1 | exprChanged |
| busyTimer | 4723 | 2 | 1 | commitWork |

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
| saveSettings | 632 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 653 | 4 | — | 0050-number-format.js |
| localeFormat | 660 | 11 | — | 0050-number-format.js |
| groupLike | 678 | 14 | — | 0050-number-format.js |
| applyNumFmt | 693 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 712 | 13 | — | 0050-number-format.js |
| isDigit | 725 | 1 | — | 0050-number-format.js |
| ungroupDots | 731 | 4 | — | 0050-number-format.js |
| toInternal | 735 | 10 | — | 0050-number-format.js |
| toDisplay | 746 | 8 | — | 0050-number-format.js |
| mathSource | 757 | 13 | — | 0050-number-format.js |
| commaMath | 771 | 17 | — | 0050-number-format.js |
| decSign | 789 | 1 | — | 0050-number-format.js |
| formatProblem | 791 | 19 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 823 | 8 | — | 0060-pro.js |
| proOffered | 831 | 1 | — | 0060-pro.js |
| hasPro | 832 | 1 | — | 0060-pro.js |
| proGate | 903 | 6 | — | 0060-pro.js |
| maxPrecision | 909 | 1 | — | 0060-pro.js |
| try3dLeft | 919 | 4 | — | 0060-pro.js |
| can3d | 923 | 1 | — | 0060-pro.js |
| TRY3D_LINE | 925 | 1 | — | 0060-pro.js |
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
| fitHistory | 1158 | 14 | — | 0070-history.js |
| histLineCheck | 1193 | 1 | — | 0070-history.js |
| numberLines | 1206 | 6 | histNo | 0070-history.js |
| ansSkip | 1220 | 1 | — | 0070-history.js |
| setAnsNos | 1229 | 4 | ansNos | 0070-history.js |
| ansOf | 1235 | 13 | — | 0070-history.js |
| ansFollowHistory | 1250 | 12 | — | 0070-history.js |
| ansNowIndex | 1263 | 6 | — | 0070-history.js |
| saveHistoryNow | 1276 | 1 | — | 0070-history.js |
| trimHistory | 1279 | 6 | — | 0070-history.js |
| clip | 1291 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1340 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1346 | 1 | — | 0080-elements-1.js |
| histUser | 1347 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1348 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1374 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1389 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1400 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1422 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1428 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1447 | 1 | — | 0080-elements-1.js |
| pinchApply | 1450 | 9 | — | 0080-elements-1.js |
| freezeLong | 1463 | 9 | — | 0080-elements-1.js |
| thawLong | 1472 | 1 | — | 0080-elements-1.js |
| bindPinch | 1473 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1581 | 1 | — | 0080-elements-1.js |
| makeKey | 1620 | 43 | — | 0080-elements-1.js |
| bindPress | 1666 | 26 | — | 0080-elements-1.js |
| openVarPop | 1695 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1709 | 1 | — | 0080-elements-1.js |
| buildKeypad | 1714 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1762 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 1785 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 1786 | 12 | — | 0080-elements-1.js |
| foldKeys | 1805 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 1821 | 35 | — | 0080-elements-1.js |
| setPage | 1856 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 1869 | 13 | — | 0080-elements-1.js |
| updateToolbar | 1882 | 9 | — | 0080-elements-1.js |
| progOn | 1902 | 1 | — | 0080-elements-1.js |
| progDigitOk | 1903 | 4 | — | 0080-elements-1.js |
| progType | 1908 | 7 | — | 0080-elements-1.js |
| progInt | 1916 | 5 | — | 0080-elements-1.js |
| progParts | 1921 | 11 | — | 0080-elements-1.js |
| progBand | 1933 | 10 | progEl | 0080-elements-1.js |
| progSave | 1943 | 1 | — | 0080-elements-1.js |
| rpnClean | 1959 | 9 | — | 0080-elements-1.js |
| rpnItem | 1969 | 8 | — | 0080-elements-1.js |
| rpnLine | 1978 | 1 | — | 0080-elements-1.js |
| rpnFill | 1980 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 1987 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 1994 | 1 | — | 0080-elements-1.js |
| rpnSave | 1996 | 1 | — | 0080-elements-1.js |
| rpnSnap | 1997 | 1 | — | 0080-elements-1.js |
| rpnKey | 2001 | 7 | — | 0080-elements-1.js |
| rpnArg | 2011 | 14 | — | 0080-elements-1.js |
| rpnWork | 2028 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2038 | 1 | — | 0080-elements-1.js |
| rpnTake | 2039 | 15 | — | 0080-elements-1.js |
| rpnOp | 2054 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2079 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2090 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2101 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2107 | 7 | — | 0080-elements-1.js |
| rpnShown | 2118 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2131 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2162 | 6 | — | 0080-elements-1.js |
| progRefresh | 2169 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2174 | 37 | progSeq | 0080-elements-1.js |
| offerUndo | 2220 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2225 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2243 | 8 | — | 0080-elements-1.js |
| tgt | 2255 | 1 | — | 0080-elements-1.js |
| targetChanged | 2256 | 1 | — | 0080-elements-1.js |
| boxSelected | 2258 | 1 | — | 0080-elements-1.js |
| insert | 2259 | 32 | — | 0080-elements-1.js |
| naturalKey | 2296 | 17 | — | 0080-elements-1.js |
| naturalMove | 2315 | 11 | — | 0080-elements-1.js |
| mlOn | 2333 | 1 | — | 0080-elements-1.js |
| mlLoad | 2334 | 10 | — | 0080-elements-1.js |
| mlSetup | 2345 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2374 | 1 | — | 0080-elements-1.js |
| mlFromField | 2377 | 12 | — | 0080-elements-1.js |
| mlChanged | 2390 | 12 | — | 0080-elements-1.js |
| mlTidy | 2405 | 5 | — | 0080-elements-1.js |
| mlWords | 2411 | 5 | — | 0080-elements-1.js |
| mlTeX | 2421 | 15 | — | 0080-elements-1.js |
| mlInsert | 2437 | 11 | — | 0080-elements-1.js |
| mlAction | 2449 | 9 | — | 0080-elements-1.js |
| action | 2458 | 86 | — | 0080-elements-1.js |
| toggleKeyboard | 2545 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2658 | 14 | — | 0080-elements-1.js |
| autosize | 2672 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2694 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2701 | 15 | — | 0080-elements-1.js |
| revealX | 2716 | 15 | — | 0080-elements-1.js |
| focusExpr | 2731 | 10 | — | 0080-elements-1.js |
| normalizeJa | 2745 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2761 | 7 | — | 0090-elements-2.js |
| normalizeField | 2768 | 7 | — | 0090-elements-2.js |
| noteField | 2785 | 9 | — | 0090-elements-2.js |
| stepField | 2794 | 13 | — | 0090-elements-2.js |
| syncTyping | 2809 | 1 | — | 0090-elements-2.js |
| exprChanged | 2810 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 2831 | 1 | — | 0090-elements-2.js |
| updateMathView | 2835 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 2865 | 8 | — | 0090-elements-2.js |
| mathMarks | 2876 | 9 | — | 0090-elements-2.js |
| naturalSource | 2888 | 8 | — | 0090-elements-2.js |
| revealAt | 2896 | 10 | — | 0090-elements-2.js |
| revealIn | 2907 | 5 | — | 0090-elements-2.js |
| inputNotes | 2941 | 72 | — | 0090-elements-2.js |
| withNotes | 3014 | 10 | — | 0090-elements-2.js |
| previewFor | 3026 | 26 | — | 0090-elements-2.js |
| runPreview | 3052 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3090 | 16 | — | 0090-elements-2.js |
| shownText | 3107 | 6 | — | 0090-elements-2.js |
| displayResult | 3113 | 6 | — | 0090-elements-2.js |
| copyResultText | 3121 | 5 | — | 0090-elements-2.js |
| latexOf | 3129 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3163 | 20 | — | 0090-elements-2.js |
| ungroupText | 3185 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3191 | 4 | — | 0090-elements-2.js |
| resultText | 3195 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3206 | 40 | — | 0090-elements-2.js |
| supText | 3259 | 1 | — | 0090-elements-2.js |
| topApprox | 3261 | 13 | — | 0090-elements-2.js |
| resultLines | 3275 | 7 | — | 0090-elements-2.js |
| hasUnits | 3283 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3288 | 7 | — | 0090-elements-2.js |
| numberNodes | 3298 | 41 | — | 0090-elements-2.js |
| plainInto | 3340 | 13 | — | 0090-elements-2.js |
| groupText | 3359 | 14 | — | 0090-elements-2.js |
| mathWords | 3377 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3441 | 8 | — | 0090-elements-2.js |
| mjLoad | 3455 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3475 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3512 | 7 | — | 0090-elements-2.js |
| showResult | 3519 | 20 | — | 0090-elements-2.js |
| fitLines | 3541 | 27 | — | 0090-elements-2.js |
| mathResult | 3574 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3714 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3715 | 6 | — | 0090-elements-2.js |
| endsOpen | 3722 | 1 | — | 0090-elements-2.js |
| localMessage | 3723 | 13 | — | 0090-elements-2.js |
| sayable | 3744 | 1 | — | 0090-elements-2.js |
| POLE | 3745 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3746 | 1 | — | 0090-elements-2.js |
| typedCall | 3748 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3759 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3772 | 1 | — | 0100-giac-1.js |
| casKind | 3773 | 15 | — | 0100-giac-1.js |
| casRuleForm | 3792 | 11 | — | 0100-giac-1.js |
| casUnsolved | 3804 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 3814 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 3824 | 10 | — | 0100-giac-1.js |
| casHint | 3836 | 13 | — | 0100-giac-1.js |
| casLoad | 3852 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 3856 | 9 | — | 0100-giac-1.js |
| casFailText | 3867 | 1 | — | 0100-giac-1.js |
| casPlain | 3874 | 1 | — | 0100-giac-1.js |
| casShownPlain | 3875 | 1 | — | 0100-giac-1.js |
| casPlainReply | 3880 | 6 | — | 0100-giac-1.js |
| casSame | 3887 | 5 | — | 0100-giac-1.js |
| casNum | 3908 | 6 | — | 0100-giac-1.js |
| casClose | 3916 | 5 | — | 0100-giac-1.js |
| ckVerdict | 3921 | 1 | — | 0100-giac-1.js |
| listOf | 3922 | 1 | — | 0100-giac-1.js |
| casCheck | 3923 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4031 | 5 | — | 0100-giac-1.js |
| casDefinite | 4041 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4093 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4125 | 23 | — | 0100-giac-1.js |
| topSplit | 4149 | 9 | — | 0100-giac-1.js |
| casAngled | 4164 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4170 | 12 | — | 0100-giac-1.js |
| casTry | 4182 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4317 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4336 | 65 | — | 0100-giac-1.js |
| topArgs | 4402 | 10 | — | 0100-giac-1.js |
| engineForm | 4416 | 77 | — | 0100-giac-1.js |
| exactAgain | 4504 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4515 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4552 | 15 | — | 0100-giac-1.js |
| quantityName | 4567 | 1 | — | 0100-giac-1.js |
| dimText | 4569 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4581 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4586 | 25 | — | 0100-giac-1.js |
| showPreview | 4619 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4631 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4632 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4633 | 35 | — | 0100-giac-1.js |
| inchHint | 4671 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4682 | 1 | — | 0100-giac-1.js |
| symbolNote | 4683 | 20 | — | 0100-giac-1.js |
| inchNote | 4703 | 11 | — | 0100-giac-1.js |
| cutMessage | 4715 | 6 | — | 0100-giac-1.js |
| commit | 4734 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4746 | 233 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 4994 | 1 | — | 0100-giac-1.js |
| keptStale | 4995 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 4997 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5001 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5008 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5052 | 19 | — | 0100-giac-1.js |
| releaseKept | 5073 | 31 | kept | 0100-giac-1.js |
| keptCut | 5109 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5157 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5178 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5188 | 16 | — | 0100-giac-1.js |
| definitionMade | 5204 | 27 | — | 0100-giac-1.js |
| setInput | 5232 | 8 | — | 0100-giac-1.js |
| ansResolved | 5246 | 13 | — | 0110-giac-2.js |
| ansAgain | 5264 | 22 | ansLater | 0110-giac-2.js |
| announce | 5309 | 7 | — | 0110-giac-2.js |
| formBoxes | 5342 | 1 | — | 0110-giac-2.js |
| cfRow | 5344 | 1 | — | 0110-giac-2.js |
| cfCol | 5345 | 1 | — | 0110-giac-2.js |
| cfOp | 5346 | 1 | — | 0110-giac-2.js |
| cfBig | 5347 | 1 | — | 0110-giac-2.js |
| cfT | 5348 | 1 | — | 0110-giac-2.js |
| cfLbl | 5349 | 1 | — | 0110-giac-2.js |
| textWidth | 5449 | 1 | — | 0110-giac-2.js |
| cfTeX | 5451 | 1 | — | 0110-giac-2.js |
| renderTeX | 5452 | 4 | — | 0110-giac-2.js |
| scanBox | 5460 | 11 | — | 0110-giac-2.js |
| boxText | 5472 | 5 | — | 0110-giac-2.js |
| isName | 5477 | 1 | — | 0110-giac-2.js |
| asUnknown | 5480 | 5 | — | 0110-giac-2.js |
| formUnknown | 5488 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5490 | 9 | — | 0110-giac-2.js |
| formVar | 5500 | 5 | — | 0110-giac-2.js |
| formValue | 5505 | 10 | — | 0110-giac-2.js |
| eqNames | 5516 | 4 | — | 0110-giac-2.js |
| countEq | 5520 | 1 | — | 0110-giac-2.js |
| formProblems | 5522 | 36 | — | 0110-giac-2.js |
| formMissing | 5559 | 9 | — | 0110-giac-2.js |
| openForm | 5569 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5690 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5752 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5776 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 5826 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 5830 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 5865 | 7 | — | 0110-giac-2.js |
| showCellPos | 5872 | 5 | — | 0110-giac-2.js |
| matrixExpr | 5877 | 26 | — | 0110-giac-2.js |
| equationsLayout | 5905 | 10 | — | 0110-giac-2.js |
| saveEqCells | 5915 | 1 | — | 0110-giac-2.js |
| buildEquations | 5916 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 5950 | 2 | — | 0110-giac-2.js |
| removeEquation | 5952 | 10 | — | 0110-giac-2.js |
| eqVarNames | 5963 | 6 | — | 0110-giac-2.js |
| eqSide | 5970 | 5 | — | 0110-giac-2.js |
| solveExpr | 5975 | 13 | — | 0110-giac-2.js |
| matrixProblem | 5989 | 4 | — | 0110-giac-2.js |
| closeForm | 5993 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6005 | 4 | — | 0110-giac-2.js |
| focusBox | 6012 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6021 | 11 | — | 0110-giac-2.js |
| formEnter | 6035 | 17 | — | 0110-giac-2.js |
| formChanged | 6052 | 63 | — | 0110-giac-2.js |
| revealResult | 6119 | 14 | — | 0110-giac-2.js |
| formInsert | 6134 | 17 | — | 0110-giac-2.js |
| formCalculate | 6151 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6176 | 8 | — | 0110-giac-2.js |
| formRestore | 6184 | 8 | — | 0110-giac-2.js |
| formRemember | 6193 | 19 | — | 0110-giac-2.js |
| keepDraft | 6215 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6220 | 5 | — | 0110-giac-2.js |
| formStep | 6226 | 14 | — | 0110-giac-2.js |
| formClear | 6240 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6251 | 23 | — | 0110-giac-2.js |
| matrixCells | 6275 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6285 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6298 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6315 | 6 | — | 0110-giac-2.js |
| pasteValue | 6323 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6331 | 10 | — | 0110-giac-2.js |
| pastedValues | 6342 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6353 | 48 | — | 0110-giac-2.js |
| pastedExpr | 6408 | 8 | — | 0110-giac-2.js |
| pasteToHistory | 6416 | 26 | — | 0110-giac-2.js |
| undoPasteToHistory | 6442 | 27 | — | 0110-giac-2.js |
| parseBlock | 6469 | 17 | — | 0110-giac-2.js |
| formPaste | 6486 | 42 | — | 0110-giac-2.js |
| splitTop | 6530 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6541 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6584 | 8 | — | 0110-giac-2.js |
| hasX | 6598 | 1 | — | 0110-giac-2.js |
| hasVar | 6599 | 1 | — | 0110-giac-2.js |
| r6 | 6600 | 1 | — | 0110-giac-2.js |
| eqVars | 6601 | 4 | — | 0110-giac-2.js |
| formGraphable | 6605 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6625 | 11 | — | 0110-giac-2.js |
| around | 6636 | 1 | — | 0110-giac-2.js |
| pairText | 6637 | 1 | — | 0110-giac-2.js |
| formGraph | 6638 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6722 | 11 | — | 0120-giac-3.js |
| plotSystem | 6734 | 15 | — | 0120-giac-3.js |
| matrixRows | 6760 | 15 | — | 0120-giac-3.js |
| graphRoute | 6775 | 32 | — | 0120-giac-3.js |
| graphOf | 6807 | 23 | — | 0120-giac-3.js |
| graphLabel | 6831 | 2 | — | 0120-giac-3.js |
| plottable | 6838 | 3 | — | 0120-giac-3.js |
| updateNextBox | 6847 | 1 | — | 0120-giac-3.js |
| beforeClose | 6849 | 4 | — | 0120-giac-3.js |
| selectBox | 6855 | 17 | — | 0120-giac-3.js |
| firstPart | 6874 | 5 | — | 0120-giac-3.js |
| lineRefs | 6886 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 6887 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 6909 | 16 | — | 0120-giac-3.js |
| insertText | 6928 | 7 | — | 0120-giac-3.js |
| wrapValue | 6935 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 6949 | 7 | — | 0120-giac-3.js |
| roundHowText | 6957 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 6963 | 20 | — | 0120-giac-3.js |
| approxDecimal | 6988 | 4 | — | 0120-giac-3.js |
| halfUlp | 6993 | 5 | — | 0120-giac-3.js |
| applyUnc | 7000 | 9 | — | 0120-giac-3.js |
| settlePM | 7013 | 1 | — | 0120-giac-3.js |
| settleUnc | 7018 | 14 | — | 0120-giac-3.js |
| pmRight | 7050 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7051 | 1 | — | 0120-giac-3.js |
| lossKind | 7052 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7067 | 1 | — | 0120-giac-3.js |
| lossFound | 7070 | 17 | — | 0120-giac-3.js |
| settleLoss | 7089 | 31 | — | 0120-giac-3.js |
| lossPreview | 7122 | 6 | — | 0120-giac-3.js |
| decParts | 7129 | 6 | — | 0120-giac-3.js |
| sigDigits | 7136 | 1 | — | 0120-giac-3.js |
| roundSig | 7138 | 12 | — | 0120-giac-3.js |
| decAgree | 7151 | 7 | — | 0120-giac-3.js |
| curPrecision | 7159 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7163 | 1 | — | 0120-giac-3.js |
| ansBack | 7179 | 10 | ansLater | 0120-giac-3.js |
| hpGet | 7193 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7195 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7199 | 5 | — | 0120-giac-3.js |
| refApprox | 7205 | 10 | — | 0120-giac-3.js |
| refineRefs | 7219 | 19 | — | 0120-giac-3.js |
| endsWithValue | 7250 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7262 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7268 | 4 | — | 0120-giac-3.js |
| insertResult | 7273 | 32 | tapRef | 0120-giac-3.js |
| addTapMark | 7307 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7316 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7318 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7324 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7325 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7333 | 1 | — | 0120-giac-3.js |
| renderHistory | 7341 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7380 | 4 | — | 0120-giac-3.js |
| drawOlder | 7384 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7399 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7403 | 12 | — | 0120-giac-3.js |
| historyItem | 7416 | 52 | — | 0120-giac-3.js |
| fitResultBox | 7470 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7496 | 16 | — | 0120-giac-3.js |
| oneItems | 7517 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7518 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7519 | 11 | — | 0120-giac-3.js |
| oneLines | 7530 | 14 | — | 0120-giac-3.js |
| edgeFade | 7546 | 6 | — | 0120-giac-3.js |
| fadeSel | 7556 | 1 | — | 0120-giac-3.js |
| fadesIn | 7557 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7570 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7579 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7605 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7656 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7657 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7665 | 32 | sheetResolve | 0120-giac-3.js |
| historyMenu | 7697 | 89 | — | 0120-giac-3.js |
| functionOfX | 7789 | 8 | — | 0120-giac-3.js |
| outerParens | 7798 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 7817 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 7876 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 7886 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 7896 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 7909 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 7913 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 7925 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 7936 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 7939 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 7959 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 7965 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 7966 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 7973 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8000 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8020 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8130 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8172 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8361 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8426 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8458 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8478 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9590 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9602 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9625 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9628 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9632 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9649 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9650 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9662 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9673 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 9735 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 9774 | 112 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 9887 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 9929 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 9936 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 9937 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 9950 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 9951 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 9952 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 9958 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 9984 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 9992 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10058 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10100 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10109 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10118 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10127 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10137 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10151 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10167 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10172 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10184 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10185 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10186 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10187 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10191 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10194 | 7 | — | 0150-a-line-of-the.js |
| ansIdx | 10202 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10203 | 9 | — | 0150-a-line-of-the.js |
| snapEntry | 10215 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10216 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10218 | 26 | — | 0150-a-line-of-the.js |
| editDependents | 10246 | 12 | — | 0150-a-line-of-the.js |
| isAnsNow | 10261 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10262 | 10 | — | 0150-a-line-of-the.js |
| redrawEntries | 10272 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10285 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10319 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10331 | 91 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10423 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10432 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10449 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10458 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10479 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10485 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10506 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10512 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10522 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10537 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10569 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10574 | 36 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 10611 | 9 | undoText | 0150-a-line-of-the.js |
| panel | 10624 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 10668 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 10735 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 10743 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 10763 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 10768 | 14 | — | 0160-examples.js |
| runStarter | 10782 | 6 | nextOpts | 0160-examples.js |
| useExample | 10930 | 5 | — | 0160-examples.js |
| openExamples | 10935 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 10969 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11004 | 7 | — | 0170-catalogs.js |
| catName | 11048 | 1 | — | 0170-catalogs.js |
| openCatalog | 11183 | 73 | — | 0170-catalogs.js |
| catalogRow | 11256 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11289 | 11 | — | 0170-catalogs.js |
| useItem | 11300 | 5 | — | 0170-catalogs.js |
| unitText | 11342 | 5 | — | 0170-catalogs.js |
| loadSugData | 11347 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11354 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11382 | 11 | — | 0170-catalogs.js |
| lookupUnit | 11393 | 15 | — | 0170-catalogs.js |
| unitsIn | 11410 | 14 | — | 0170-catalogs.js |
| unitNote | 11424 | 1 | — | 0170-catalogs.js |
| conversionChips | 11426 | 13 | — | 0170-catalogs.js |
| nameChips | 11441 | 38 | — | 0170-catalogs.js |
| unitCategory | 11480 | 4 | — | 0170-catalogs.js |
| showSuggest | 11484 | 11 | — | 0170-catalogs.js |
| applySuggest | 11496 | 15 | — | 0170-catalogs.js |
| ARG_WORDS | 11516 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11556 | 62 | — | 0170-catalogs.js |
| argContext | 11623 | 18 | — | 0170-catalogs.js |
| updateArgHint | 11641 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 11676 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 11704 | 1 | — | 0180-plot.js |
| topParts | 11706 | 12 | — | 0180-plot.js |
| topEquals | 11719 | 9 | — | 0180-plot.js |
| lineItems | 11731 | 28 | — | 0180-plot.js |
| equal2dKey | 11763 | 1 | — | 0180-plot.js |
| equal2dFor | 11764 | 9 | — | 0180-plot.js |
| plotItems | 11773 | 7 | — | 0180-plot.js |
| boxKind | 11781 | 1 | — | 0180-plot.js |
| tRange | 11783 | 1 | — | 0180-plot.js |
| sampleCurve | 11785 | 27 | — | 0180-plot.js |
| marchCells | 11814 | 48 | — | 0180-plot.js |
| gridAxis | 11862 | 1 | — | 0180-plot.js |
| computeImplicit | 11864 | 45 | — | 0180-plot.js |
| implicitWindow | 11910 | 8 | — | 0180-plot.js |
| shownExpr | 11921 | 1 | — | 0180-plot.js |
| setItems | 11922 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 11959 | 1 | — | 0190-sliders.js |
| sliderLetters | 11961 | 13 | — | 0190-sliders.js |
| withSliders | 11975 | 4 | — | 0190-sliders.js |
| sliderOf | 11982 | 9 | — | 0190-sliders.js |
| sliderSet | 11991 | 5 | — | 0190-sliders.js |
| sliderNum | 11997 | 5 | — | 0190-sliders.js |
| sliderValues | 12002 | 5 | — | 0190-sliders.js |
| sliderShown | 12007 | 1 | — | 0190-sliders.js |
| sliderBox | 12010 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12136 | 22 | — | 0190-sliders.js |
| sliderGif | 12160 | 39 | — | 0190-sliders.js |
| frameWithBand | 12200 | 12 | — | 0190-sliders.js |
| closedCurve | 12214 | 6 | — | 0190-sliders.js |
| selfCrossings | 12226 | 35 | — | 0190-sliders.js |
| crossesItself | 12261 | 38 | — | 0190-sliders.js |
| overlapShare | 12302 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12338 | 1 | — | 0190-sliders.js |
| curveValue | 12339 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12353 | 23 | — | 0190-sliders.js |
| computeCurves | 12376 | 9 | — | 0190-sliders.js |
| curvesBox | 12386 | 8 | — | 0190-sliders.js |
| drawCurves | 12394 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12414 | 10 | — | 0190-sliders.js |
| openPlot | 12424 | 174 | — | 0190-sliders.js |
| openPlotWith | 12606 | 30 | — | 0190-sliders.js |
| askEngine | 12642 | 4 | — | 0190-sliders.js |
| numValue | 12650 | 4 | — | 0190-sliders.js |
| exactText | 12655 | 4 | — | 0190-sliders.js |
| applyPending | 12660 | 35 | — | 0190-sliders.js |
| compute | 12695 | 84 | — | 0190-sliders.js |
| autoView | 12779 | 50 | — | 0190-sliders.js |
| ctlRoom | 12830 | 4 | — | 0190-sliders.js |
| withoutRoom | 12835 | 5 | — | 0190-sliders.js |
| gifRoom | 12841 | 5 | — | 0190-sliders.js |
| niceStep | 12846 | 6 | — | 0190-sliders.js |
| engineNum | 12853 | 3 | — | 0190-sliders.js |
| fmt | 12857 | 7 | — | 0190-sliders.js |
| gridValues | 12866 | 8 | — | 0190-sliders.js |
| viewOk | 12875 | 4 | — | 0190-sliders.js |
| draw | 12879 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 12990 | 27 | — | 0190-sliders.js |
| shortValue | 13019 | 10 | — | 0190-sliders.js |
| zoom | 13029 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13060 | 134 | — | 0190-sliders.js |
| showPoint | 13194 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13220 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13266 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13267 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13272 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13288 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13292 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13293 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13308 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13334 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13341 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13356 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13397 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13401 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13402 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13404 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13413 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13424 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13435 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13446 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13470 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13483 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13504 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13511 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13518 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13537 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13555 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13557 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13570 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13597 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13599 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13604 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 13617 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 13625 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 13627 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 13646 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 13669 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 13675 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 13682 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 13701 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 13727 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 13739 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 13752 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 13759 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 13760 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 13762 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 13763 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 13769 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 13786 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 13813 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 13880 | 56 | — | 0230-area.js |
| syncAreaBox | 13937 | 8 | — | 0230-area.js |
| setAreaOpen | 13947 | 11 | — | 0230-area.js |
| revToggled | 13960 | 11 | — | 0230-area.js |
| revFailed | 13979 | 6 | — | 0230-area.js |
| revLit | 13985 | 1 | — | 0230-area.js |
| revTo3d | 13986 | 25 | — | 0230-area.js |
| revHint | 14013 | 5 | — | 0230-area.js |
| revReady | 14020 | 7 | — | 0230-area.js |
| buildShapes | 14031 | 27 | — | 0230-area.js |
| buildShapes2d | 14058 | 1 | — | 0230-area.js |
| drawShape2d | 14061 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14072 | 19 | — | 0230-area.js |
| areaG | 14091 | 1 | — | 0230-area.js |
| areaTyped | 14095 | 1 | — | 0230-area.js |
| areaPairChanged | 14096 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14163 | 16 | — | 0230-area.js |
| findCrossings | 14181 | 32 | — | 0230-area.js |
| niceNumber | 14215 | 14 | — | 0230-area.js |
| short | 14229 | 1 | — | 0230-area.js |
| numberPart | 14231 | 4 | — | 0230-area.js |
| splitRoots | 14236 | 8 | — | 0230-area.js |
| computeArea | 14247 | 9 | — | 0230-area.js |
| areaKey | 14257 | 4 | — | 0230-area.js |
| showAreaMode | 14261 | 7 | — | 0230-area.js |
| setAreaMode | 14268 | 11 | — | 0230-area.js |
| revealArea | 14280 | 9 | — | 0230-area.js |
| computeAreaOnly | 14290 | 72 | — | 0230-area.js |
| numberPartVec | 14362 | 1 | — | 0230-area.js |
| seriesY | 14365 | 11 | — | 0230-area.js |
| drawArea | 14376 | 88 | — | 0230-area.js |
| fmtK | 14465 | 5 | — | 0230-area.js |
| revState | 14471 | 4 | — | 0230-area.js |
| revUndoable | 14475 | 12 | — | 0230-area.js |
| revRestore | 14487 | 7 | — | 0230-area.js |
| revOpen | 14495 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14514 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14515 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14517 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14520 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14529 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14532 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14544 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14578 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14585 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14593 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 14613 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 14623 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 14627 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 14682 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 14684 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 14822 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 14849 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 14928 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15070 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15102 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15115 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15131 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15132 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15134 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15146 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15159 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15166 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15170 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15181 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15387 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15404 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15570 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15588 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15591 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 15615 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 15635 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 15642 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 15667 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 15680 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 15746 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 15859 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 15894 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 15907 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 15936 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 15958 | 1 | — | 0260-volume.js |
| shapeTo3d | 15960 | 7 | — | 0260-volume.js |
| buildVolume3d | 15967 | 141 | — | 0260-volume.js |
| volumeAuto | 16110 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16122 | 5 | — | 0260-volume.js |
| drawSphere | 16129 | 25 | — | 0260-volume.js |
| clearVolume | 16155 | 8 | — | 0260-volume.js |
| setVolumeShade | 16165 | 14 | — | 0260-volume.js |
| solidNow | 16187 | 7 | — | 0260-volume.js |
| showSolidValues | 16194 | 17 | — | 0260-volume.js |
| solidRefresh | 16212 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16217 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16224 | 30 | — | 0260-volume.js |
| volumeSetup | 16255 | 10 | — | 0260-volume.js |
| realRegion | 16275 | 9 | — | 0260-volume.js |
| findRealRegion | 16284 | 58 | — | 0260-volume.js |
| signChanges | 16343 | 9 | — | 0260-volume.js |
| polar | 16352 | 1 | — | 0260-volume.js |
| regionExpr | 16355 | 6 | — | 0260-volume.js |
| regionNumeric | 16363 | 10 | — | 0260-volume.js |
| regionDigits | 16374 | 1 | — | 0260-volume.js |
| regionExact | 16380 | 1 | — | 0260-volume.js |
| regionIntegral | 16383 | 9 | — | 0260-volume.js |
| aboutValue | 16393 | 1 | — | 0260-volume.js |
| computeVolume | 16396 | 32 | — | 0260-volume.js |
| encOffer | 16431 | 9 | — | 0260-volume.js |
| computeSurface | 16442 | 64 | — | 0260-volume.js |
| encD | 16529 | 1 | — | 0260-volume.js |
| encGrid | 16531 | 5 | — | 0260-volume.js |
| encParts | 16537 | 22 | — | 0260-volume.js |
| encEdge | 16561 | 14 | — | 0260-volume.js |
| nearSimples | 16576 | 12 | — | 0260-volume.js |
| nearSimple | 16588 | 1 | — | 0260-volume.js |
| shiftSq | 16590 | 1 | — | 0260-volume.js |
| encValues | 16592 | 1 | — | 0260-volume.js |
| encRound | 16594 | 39 | — | 0260-volume.js |
| encRect | 16635 | 33 | — | 0260-volume.js |
| encSum | 16670 | 28 | — | 0260-volume.js |
| encNumeric | 16700 | 6 | — | 0260-volume.js |
| encText | 16707 | 12 | — | 0260-volume.js |
| encExpr | 16721 | 13 | — | 0260-volume.js |
| encIntegral | 16736 | 20 | — | 0260-volume.js |
| encRegion | 16759 | 34 | — | 0260-volume.js |
| computeEnclosed | 16794 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 16883 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 16884 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 16898 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 16915 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 16917 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17016 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17088 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17105 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17105 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17107 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17114 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17129 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17137 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17143 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17177 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17187 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17198 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17282 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17288 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17306 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17379 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17381 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17390 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17415 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17446 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17512 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17532 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17545 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17556 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17557 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17563 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 17613 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 17614 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 17620 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 17644 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 17653 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 17684 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 17691 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 17694 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 17701 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 17719 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 17723 | 13 | — | 0290-3d-plot-1.js |
| viridis | 17738 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 17743 | 1 | — | 0290-3d-plot-1.js |
| build3d | 17744 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 17919 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 17932 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 17982 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 17990 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18006 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18040 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18058 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18059 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18066 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18072 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18084 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18089 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18104 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18123 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18144 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18194 | 10 | — | 0290-3d-plot-1.js |
| labText | 18205 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18208 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18209 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18220 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18235 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18240 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18259 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18274 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18303 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18305 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18307 | 1 | — | 0290-3d-plot-1.js |
| digits | 18309 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18319 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18323 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18330 | 29 | — | 0290-3d-plot-1.js |
| digText | 18360 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18369 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18371 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18373 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18377 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18389 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18469 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18478 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18494 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18501 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 18665 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 18692 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 18721 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 18742 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 18754 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 18767 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 18780 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 18840 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 18843 | 12 | — | 0290-3d-plot-1.js |
| specRims | 18872 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 18950 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 18981 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19023 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19069 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19076 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19082 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19091 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19096 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19102 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19103 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19104 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19108 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19109 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19110 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19118 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19170 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19194 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19251 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19281 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19312 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19336 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19343 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19398 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19405 | 177 | — | 0300-3d-plot-2.js |
| matLook | 19616 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 19635 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 19678 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 19681 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 19682 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 19684 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 19688 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 19694 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 19809 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 19857 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 19877 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20012 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20025 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20082 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20203 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20368 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20411 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 20611 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 20632 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 20634 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 20645 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 20664 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 20695 | 1 | — | 0310-3d-plot-3.js |
| pp | 20697 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 20700 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 20707 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 20717 | 5 | — | 0310-3d-plot-3.js |
| earClip | 20724 | 32 | — | 0310-3d-plot-3.js |
| revolve | 20762 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 20802 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 20810 | 5 | — | 0310-3d-plot-3.js |
| extrude | 20817 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 20847 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 20849 | 5 | — | 0310-3d-plot-3.js |
| headPts | 20856 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 20873 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 20887 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 20962 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21077 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21147 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21176 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21229 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21254 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21313 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21325 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21577 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21581 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22364 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22377 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22398 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22429 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 22649 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 22650 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 22652 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 22661 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 22662 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 22664 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 22667 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 22668 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 22674 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 22685 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 22686 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 22699 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 22732 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 22744 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 22764 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 22787 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 22811 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 22832 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 22847 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 22867 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 22892 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 22902 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 22925 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 22954 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23476 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23482 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23484 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 23503 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23561 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 23565 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 23571 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23579 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23591 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 23791 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 23794 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 23797 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 23798 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 23799 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 23825 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 23832 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 23844 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 23853 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 23873 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 23896 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 23902 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 23906 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 23925 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 23963 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24007 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24041 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24043 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24044 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24050 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24052 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24064 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24077 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24089 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24100 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24119 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24132 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24154 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24161 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24173 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24178 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24223 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24251 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24266 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24303 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24371 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24580 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24605 | 14 | — | 0380-user-definitions.js |
| noteNames | 24620 | 10 | — | 0380-user-definitions.js |
| defineAgain | 24632 | 20 | — | 0380-user-definitions.js |
| openDefs | 24652 | 148 | — | 0380-user-definitions.js |
| updateVarsBtn | 24801 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 24809 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 24827 | 9 | — | 0390-exchange-rates.js |
| openRates | 24836 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 24870 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 24877 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 24888 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 24898 | 16 | — | 0400-history-search-selection.js |
| openHistSelect | 24933 | 15 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 24948 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 24959 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 24970 | 10 | selLast | 0400-history-search-selection.js |
| updateSelected | 24980 | 33 | selSeq | 0400-history-search-selection.js |
| answerNumber | 25016 | 12 | — | 0400-history-search-selection.js |
| valueNumber | 25029 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 25036 | 12 | — | 0400-history-search-selection.js |
| selMore | 25048 | 29 | — | 0400-history-search-selection.js |
| numbersTo | 25078 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25083 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25094 | 4 | — | 0400-history-search-selection.js |
| tableAnswer | 25098 | 10 | — | 0400-history-search-selection.js |
| tableExpr | 25111 | 5 | — | 0400-history-search-selection.js |
| copySelectedTable | 25116 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25141 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25166 | 12 | — | 0410-memory-keys.js |
| showMemory | 25178 | 4 | — | 0410-memory-keys.js |
| memOp | 25182 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25234 | 9 | — | 0420-what-is-new.js |
| NEWS_21 | 25247 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25257 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25263 | 5 | — | 0420-what-is-new.js |
| closeNews | 25270 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25271 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25316 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25339 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25340 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25343 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25354 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25356 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25385 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25395 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25400 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25409 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25459 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 25461 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 25477 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 25486 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 25494 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 25511 | 19 | — | 0430-display-digits-per-screen.js |
| decSmall | 25531 | 10 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 25547 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 25554 | 14 | — | 0430-display-digits-per-screen.js |
| seenExact | 25570 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 25573 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 25579 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 25588 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 25598 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 25609 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 25632 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 25653 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 25654 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 25668 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 25674 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 25680 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 25695 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtNum | 25795 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 25823 | 4 | — | 0440-everyday-calculations.js |
| readBox | 25829 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 25838 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 25845 | 4 | — | 0440-everyday-calculations.js |
| decOf | 25854 | 3 | — | 0440-everyday-calculations.js |
| decShown | 25859 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 25864 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 25865 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 25866 | 7 | — | 0440-everyday-calculations.js |
| numBox | 25875 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 25880 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 25891 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 25898 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 25922 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 25925 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 25942 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 25973 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 25980 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 25983 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 25986 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 25990 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26001 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26020 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26235 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26253 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26255 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26263 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26266 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26275 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26282 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26289 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26317 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26318 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26322 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26334 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26348 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26410 | 28 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 26442 | 72 | — | 0440-everyday-calculations.js |
| splitExact | 26522 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 26535 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 26568 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 26631 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 26633 | 30 | — | 0440-everyday-calculations.js |
| investLine | 26669 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 26676 | 1 | — | 0445-everyday-calculations-2.js |
| money | 26678 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 26679 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 26681 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 26681 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 26682 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 26684 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 26685 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 26688 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 26692 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 26692 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 26694 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 26695 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 26696 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 26698 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 26700 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 26713 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 26719 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 26722 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 26723 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 26727 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 26786 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 26796 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 26806 | 94 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 26906 | 77 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 26985 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27034 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27107 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27147 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27152 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27158 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27216 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27223 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27225 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27245 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27246 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27247 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27249 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27252 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27253 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27299 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27314 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27318 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27324 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27330 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27376 | 1 | — | 0450-conversion.js |
| fuelFrom | 27377 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27380 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27399 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27401 | 5 | — | 0460-statistics-1.js |
| statNum | 27407 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27422 | 5 | — | 0460-statistics-1.js |
| statVal | 27431 | 4 | — | 0460-statistics-1.js |
| statPlain | 27442 | 16 | — | 0460-statistics-1.js |
| statTextTo | 27463 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 27475 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 27486 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 27499 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 27506 | 4 | — | 0460-statistics-1.js |
| statMedian | 27516 | 1 | — | 0460-statistics-1.js |
| statSum | 27520 | 5 | — | 0460-statistics-1.js |
| statOne | 27526 | 17 | — | 0460-statistics-1.js |
| allSame | 27546 | 1 | — | 0460-statistics-1.js |
| statLine | 27549 | 17 | — | 0460-statistics-1.js |
| statR2 | 27568 | 10 | — | 0460-statistics-1.js |
| statModels | 27579 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 27698 | 5 | — | 0460-statistics-1.js |
| noteExpand | 27708 | 14 | — | 0460-statistics-1.js |
| slipKey | 27750 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 27752 | 155 | — | 0460-statistics-1.js |
| importDecode | 27922 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 27939 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 27960 | 7 | — | 0460-statistics-1.js |
| importParse | 27968 | 33 | — | 0460-statistics-1.js |
| importFailText | 28001 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28012 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28027 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28102 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28127 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28133 | 2 | — | 0460-statistics-1.js |
| noteWord | 28136 | 1 | — | 0460-statistics-1.js |
| noteUses | 28138 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28147 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 28798 | 9 | — | 0460-statistics-1.js |
| DISTS | 28808 | 7 | — | 0460-statistics-1.js |
| distCheck | 28817 | 7 | — | 0460-statistics-1.js |
| distPdf | 28825 | 14 | — | 0460-statistics-1.js |
| distMoments | 28840 | 7 | — | 0470-statistics-2.js |
| distRange | 28847 | 8 | — | 0470-statistics-2.js |
| distExpr | 28861 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 28878 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 28921 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 28949 | 15 | — | 0470-statistics-2.js |
| niceTicks | 28965 | 8 | — | 0470-statistics-2.js |
| tickNum | 28973 | 1 | — | 0470-statistics-2.js |
| binStep | 28977 | 10 | — | 0470-statistics-2.js |
| statPoly | 28988 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29009 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29011 | 1 | — | 0470-statistics-2.js |
| statsWith | 29015 | 6 | — | 0470-statistics-2.js |
| openStatsTool | 29021 | 700 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 29721 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30084 | 1 | — | 0480-tools-1.js |
| toolMatches | 30085 | 6 | — | 0480-tools-1.js |
| toolTexts | 30096 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30109 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30118 | 4 | — | 0480-tools-1.js |
| toolMoment | 30127 | 1 | — | 0480-tools-1.js |
| toolCopy | 30128 | 1 | — | 0480-tools-1.js |
| toolKeep | 30129 | 1 | — | 0480-tools-1.js |
| toolMemo | 30131 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30132 | 1 | — | 0480-tools-1.js |
| itApi | 30133 | 8 | — | 0480-tools-1.js |
| loadCAD | 30142 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30148 | 4 | — | 0480-tools-1.js |
| cadApi | 30152 | 12 | — | 0480-tools-1.js |
| openCAD | 30164 | 4 | — | 0480-tools-1.js |
| pickCad | 30170 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 30195 | 8 | — | 0480-tools-1.js |
| cadArrived | 30203 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30230 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30233 | 4 | — | 0480-tools-1.js |
| arApi | 30239 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30246 | 3 | — | 0480-tools-1.js |
| loadTech | 30252 | 4 | — | 0480-tools-1.js |
| jsonOf | 30256 | 1 | — | 0480-tools-1.js |
| techApi | 30257 | 23 | — | 0480-tools-1.js |
| openTech | 30280 | 3 | — | 0480-tools-1.js |
| addToolLine | 30285 | 11 | histPinned | 0480-tools-1.js |
| openToolLine | 30296 | 1 | — | 0480-tools-1.js |
| itKindOf | 30301 | 10 | — | 0480-tools-1.js |
| itWork | 30311 | 4 | — | 0480-tools-1.js |
| itPreview | 30316 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 30324 | 6 | — | 0480-tools-1.js |
| updateItBand | 30333 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30349 | 3 | — | 0480-tools-1.js |
| useTool | 30352 | 11 | — | 0480-tools-1.js |
| toolRow | 30363 | 5 | — | 0480-tools-1.js |
| openTools | 30368 | 34 | — | 0480-tools-1.js |
| PH_CATS | 30411 | 2 | — | 0480-tools-1.js |
| PV | 30414 | 23 | — | 0480-tools-1.js |
| PHYS | 30439 | 144 | — | 0480-tools-1.js |
| sigDigits | 30584 | 8 | — | 0480-tools-1.js |
| sigRound | 30594 | 13 | — | 0480-tools-1.js |
| unitShow | 30608 | 1 | — | 0480-tools-1.js |
| supNum | 30609 | 1 | — | 0480-tools-1.js |
| unitDim | 30612 | 8 | — | 0480-tools-1.js |
| physValue | 30622 | 11 | — | 0480-tools-1.js |
| physParse | 30634 | 6 | — | 0480-tools-1.js |
| physSolve | 30641 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 30681 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 30878 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 30879 | 1 | — | 0480-tools-1.js |
| prRng | 30882 | 5 | — | 0480-tools-1.js |
| prGcd | 30887 | 1 | — | 0480-tools-1.js |
| prQ | 30888 | 1 | — | 0480-tools-1.js |
| prQtext | 30889 | 1 | — | 0480-tools-1.js |
| prPoly | 30892 | 9 | — | 0480-tools-1.js |
| prMake | 30902 | 75 | — | 0480-tools-1.js |
| prSteps | 30978 | 1 | — | 0480-tools-1.js |
| prAsk | 30979 | 6 | — | 0480-tools-1.js |
| prAnswer | 30986 | 8 | — | 0480-tools-1.js |
| prParts | 30995 | 7 | — | 0480-tools-1.js |
| prJudge | 31003 | 23 | — | 0480-tools-1.js |
| prHint | 31027 | 11 | — | 0480-tools-1.js |
| prRedo | 31038 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31039 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31040 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31044 | 2 | — | 0480-tools-1.js |
| prIsIT | 31046 | 1 | — | 0480-tools-1.js |
| prSub | 31047 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31048 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31049 | 76 | — | 0480-tools-1.js |
| prAskIT | 31125 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31151 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 31163 | 18 | — | 0480-tools-1.js |
| prHintIT | 31182 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31210 | 32 | — | 0480-tools-1.js |
| itGoName | 31358 | 6 | — | 0490-tools-2.js |
| itGo | 31364 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31369 | 23 | — | 0490-tools-2.js |
| openITIndex | 31392 | 12 | — | 0490-tools-2.js |
| prPrintPage | 31406 | 13 | — | 0490-tools-2.js |
| prPrint | 31419 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 31429 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 31539 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 31623 | 1 | — | 0490-tools-2.js |
| cardOf | 31632 | 1 | — | 0490-tools-2.js |
| levelName | 31633 | 1 | — | 0490-tools-2.js |
| openLearn | 31634 | 29 | — | 0490-tools-2.js |
| cardGraph | 31664 | 34 | — | 0490-tools-2.js |
| cardExample | 31699 | 18 | — | 0490-tools-2.js |
| cardSection | 31717 | 1 | — | 0490-tools-2.js |
| openCard | 31719 | 34 | — | 0490-tools-2.js |
| autoArgs | 31754 | 10 | — | 0490-tools-2.js |
| openAutoCard | 31764 | 27 | — | 0490-tools-2.js |
| keyWhere | 31795 | 8 | — | 0490-tools-2.js |
| howShown | 31803 | 1 | — | 0490-tools-2.js |
| howGo | 31804 | 1 | — | 0490-tools-2.js |
| howRow | 31805 | 9 | — | 0490-tools-2.js |
| cardForLine | 31815 | 24 | — | 0490-tools-2.js |
| cardKeys | 31840 | 1 | — | 0490-tools-2.js |
| cardHow | 31845 | 7 | — | 0490-tools-2.js |
| lsE | 31853 | 1 | — | 0490-tools-2.js |
| lsS | 31854 | 1 | — | 0490-tools-2.js |
| lessonFill | 31865 | 10 | — | 0490-tools-2.js |
| prHow | 31876 | 1 | — | 0490-tools-2.js |
| unitSheet | 31879 | 10 | — | 0490-tools-2.js |
| newestLine | 31892 | 1 | — | 0490-tools-2.js |
| openToolId | 31893 | 1 | — | 0490-tools-2.js |
| open3dTry | 31894 | 7 | — | 0490-tools-2.js |
| needLine | 31901 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 31902 | 36 | — | 0490-tools-2.js |
| openAppCard | 31938 | 9 | — | 0490-tools-2.js |
| ownFormulas | 31957 | 4 | — | 0490-tools-2.js |
| openAreaTool | 31962 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 31970 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 31982 | 8 | — | 0500-lists.js |
| openLists | 31990 | 6 | — | 0500-lists.js |
| recalcWithDigits | 32000 | 38 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 32053 | 2 | — | 0510-result-actions.js |
| copyActs | 32055 | 1 | — | 0510-result-actions.js |
| valueSheet | 32056 | 6 | — | 0510-result-actions.js |
| resultSheet | 32064 | 12 | — | 0510-result-actions.js |
| shownToEngine | 32078 | 7 | — | 0510-result-actions.js |
| keepResult | 32090 | 43 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 32247 | 198 | S, lastSaved | 0520-settings.js |
| settingsChanged | 32445 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 32478 | 10 | — | 0520-settings.js |
| fitBar | 32492 | 8 | — | 0520-settings.js |
| setPrecisionNow | 32503 | 10 | — | 0520-settings.js |
| precisionSheet | 32514 | 14 | — | 0520-settings.js |
| cycle | 32528 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 32554 | 5 | — | 0530-about.js |
| shareApp | 32560 | 6 | — | 0530-about.js |
| sendFeedback | 32568 | 9 | — | 0530-about.js |
| openAbout | 32577 | 51 | — | 0530-about.js |
| loadLicenses | 32629 | 10 | — | 0530-about.js |
| openLicenses | 32639 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| proPrompt | 32672 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 32709 | 5 | — | 0540-pro.js |
| openTerms | 32717 | 1 | — | 0540-pro.js |
| cautionLine | 32723 | 4 | — | 0540-pro.js |
| joinSentences | 32728 | 4 | — | 0540-pro.js |
| PRO_FIXED | 32733 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 32745 | 1 | — | 0540-pro.js |
| PRO_LINE | 32747 | 24 | — | 0540-pro.js |
| PRO_INFO | 32772 | 32 | — | 0540-pro.js |
| proFeatures | 32808 | 7 | — | 0540-pro.js |
| proIco | 32838 | 6 | — | 0540-pro.js |
| freeFeatures | 32845 | 6 | — | 0540-pro.js |
| openPro | 32851 | 7 | — | 0540-pro.js |
| proStrip | 32862 | 18 | — | 0540-pro.js |
| fillPro | 32880 | 78 | — | 0540-pro.js |
| buyPro | 32958 | 4 | — | 0540-pro.js |
| restorePro | 32962 | 5 | — | 0540-pro.js |
| proChanged | 32968 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 32984 | 30 | — | 0550-export.js |
| plainNumber | 33015 | 5 | — | 0550-export.js |
| clearHistImport | 33028 | 4 | histImport | 0550-export.js |
| importHistory | 33032 | 6 | histImport | 0550-export.js |
| fitFormOk | 33052 | 1 | — | 0550-export.js |
| histArith | 33053 | 15 | — | 0550-export.js |
| histValueOk | 33068 | 1 | — | 0550-export.js |
| histDec | 33076 | 1 | — | 0550-export.js |
| histKindCell | 33082 | 1 | — | 0550-export.js |
| histSolFits | 33088 | 7 | — | 0550-export.js |
| histValueFits | 33098 | 13 | — | 0550-export.js |
| histToolFromFile | 33115 | 15 | — | 0550-export.js |
| histKeyExpr | 33131 | 1 | — | 0550-export.js |
| histFromComma | 33133 | 7 | — | 0550-export.js |
| histFromFile | 33144 | 6 | — | 0550-export.js |
| histExprFromFile | 33153 | 4 | — | 0550-export.js |
| histMinute | 33159 | 1 | — | 0550-export.js |
| histFileSame | 33172 | 21 | — | 0550-export.js |
| histAnswerKey | 33196 | 6 | — | 0550-export.js |
| histSameLine | 33202 | 7 | — | 0550-export.js |
| renumberRead | 33213 | 12 | histNo | 0550-export.js |
| histTimeFromFile | 33226 | 6 | — | 0550-export.js |
| parseHistoryFile | 33233 | 66 | — | 0550-export.js |
| histCsvKey | 33306 | 1 | — | 0550-export.js |
| readHistoryFile | 33315 | 66 | histPinned | 0550-export.js |
| historyFileText | 33385 | 1 | — | 0550-export.js |
| exportHistory | 33388 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 33419 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 33424 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 33432 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 33442 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 33448 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 33457 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 33475 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 33505 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 33528 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 33535 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 33570 | 7 | — | 0570-back-pause.js |
| resetKeys | 33581 | 14 | — | 0570-back-pause.js |
| resetSheet | 33595 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 33620 | 12 | — | 0570-back-pause.js |
| undoReady | 33634 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 33638 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 33640 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 33643 | 7 | — | 0570-back-pause.js |
| resetAll | 33650 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 33680 | 5 | — | 0570-back-pause.js |
| putBackDefs | 33686 | 10 | — | 0570-back-pause.js |
| resetUndo | 33696 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 33756 | 7 | — | 0570-back-pause.js |
| backupPartOf | 33765 | 9 | — | 0570-back-pause.js |
| plainObj | 33774 | 1 | — | 0570-back-pause.js |
| nameOk | 33776 | 1 | — | 0570-back-pause.js |
| textOk | 33777 | 1 | — | 0570-back-pause.js |
| defVarOk | 33778 | 1 | — | 0570-back-pause.js |
| defFuncOk | 33779 | 1 | — | 0570-back-pause.js |
| backupValue | 33781 | 38 | — | 0570-back-pause.js |
| backupCheck | 33822 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 33871 | 4 | — | 0570-back-pause.js |
| utf8Size | 33896 | 10 | — | 0570-back-pause.js |
| megabytes | 33906 | 1 | — | 0570-back-pause.js |
| groupedInt | 33907 | 1 | — | 0570-back-pause.js |
| backupOver | 33909 | 35 | — | 0570-back-pause.js |
| backupData | 33945 | 23 | — | 0570-back-pause.js |
| backupExport | 33968 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 34005 | 12 | — | 0570-back-pause.js |
| backupImportPick | 34019 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 34037 | 13 | — | 0570-back-pause.js |
| backupArrived | 34051 | 7 | — | 0570-back-pause.js |
| backupSheet | 34059 | 25 | sheetResolve | 0570-back-pause.js |
| backupApply | 34085 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 34134 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 34135 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 34168 | 3 | — | 0580-boot.js |
| activeSkin | 34171 | 1 | — | 0580-boot.js |
| skinFace | 34173 | 6 | — | 0580-boot.js |
| openSettingAt | 34180 | 8 | — | 0580-boot.js |
| openThemes | 34189 | 5 | — | 0580-boot.js |
| closeSkinTip | 34199 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 34200 | 21 | skinTip | 0580-boot.js |
| tellBars | 34224 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 34234 | 7 | — | 0580-boot.js |
| addKeyHint | 34242 | 4 | — | 0580-boot.js |
| syncKeyHints | 34246 | 6 | — | 0580-boot.js |
| fitKeyHints | 34254 | 13 | — | 0580-boot.js |
| applyTheme | 34268 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 34299 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 34323 | 20 | — | 0580-boot.js |
| chooseLanguage | 34346 | 5 | — | 0580-boot.js |
| langAutoLabel | 34352 | 5 | — | 0580-boot.js |
| langAutoNote | 34357 | 1 | — | 0580-boot.js |
| setLanguage | 34358 | 25 | — | 0580-boot.js |
| boot | 34407 | 28 | — | 0580-boot.js |
| startupMark | 34440 | 8 | — | 0580-boot.js |
| startEngine | 34448 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |

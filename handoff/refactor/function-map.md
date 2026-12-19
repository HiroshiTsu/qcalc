# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 34,307、ページの関数の一番上の関数 1,500、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21560 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 28828 | 695 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 27966 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 22933 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21304 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4725 | 233 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 25911 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24325 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15160 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 32049 | 198 | settings | 0520-settings.js |
| liquidPaint | 20390 | 195 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 8151 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 30483 | 189 | tools | 0480-tools-1.js |
| openProfileTool | 23552 | 186 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| surfacePaint | 19384 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12403 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 17723 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15383 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18480 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20182 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 29523 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 27571 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 24602 | 148 | user definitions | 0380-user-definitions.js |
| PHYS | 30241 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 15946 | 141 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 14907 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 14663 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13039 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 19856 | 133 | 3D plot | 0300-3d-plot-2.js |
| casTry | 4169 | 130 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10410 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1300 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2248 | 19 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26141 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1199 | 13 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 9882 | 33 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1307 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1754 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 1989 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 24776 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7319 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2213 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 24882 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 27844 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1304 | 43 | 2 | keepLine, releaseKept |
| histSel | 1280 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1309 | 7 | 2 | liveCell, liveCellOff |
| page | 1589 | 7 | 2 | setPage, settingsChanged |
| sugData | 11295 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 33935 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1280 | 4 | 2 | closeNews, showNews |
| fromBand | 1310 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 443 | 3 | 2 | ansAgain, ansBack |
| committing | 4702 | 3 | 2 | commit, commitWork |
| skinTip | 34000 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1280 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1309 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1380 | 2 | 2 | autoFold, foldKeys |
| stopping | 4702 | 2 | 2 | commit, commitWork |
| refitT | 564 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 626 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1280 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1308 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4702 | 1 | 2 | commitWork, startEngine |
| nextOpts | 10741 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11295 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11295 | 1 | 2 | keepLine, updateSuggest |
| histImport | 32827 | 1 | 2 | clearHistImport, importHistory |
| S | 596 | 79 | 1 | openSettings |
| NF | 666 | 45 | 1 | applyNumFmt |
| commaMode | 666 | 36 | 1 | applyNumFmt |
| engineReady | 2768 | 11 | 1 | startEngine |
| ansNos | 1215 | 8 | 1 | setAnsNos |
| PRO | 816 | 6 | 1 | proChanged |
| keysFolded | 1798 | 6 | 1 | foldKeys |
| dualKeys | 1754 | 5 | 1 | applyDualKeys |
| histTouching | 1323 | 4 | 1 | histTouchEnd |
| rpnKeys | 1707 | 4 | 1 | buildKeypad |
| digitsSeen | 25413 | 4 | 1 | digitsMark |
| histReveal | 1313 | 3 | 1 | revealHistLine |
| pinch | 1440 | 3 | 1 | bindPinch |
| olderJob | 7319 | 3 | 1 | renderHistory |
| engineName | 32346 | 3 | 1 | startEngine |
| toastTimer | 284 | 2 | 1 | toast |
| ansFromPage | 453 | 2 | 1 | setAnsFromPage |
| memory | 1282 | 2 | 1 | memOp |
| liveRes | 1308 | 2 | 1 | showPreview |
| progEl | 1926 | 2 | 1 | progBand |
| previewTimer | 2768 | 2 | 1 | exprChanged |
| busyTimer | 4702 | 2 | 1 | commitWork |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 269 | 1 | — | 0020-helpers.js |
| trf | 272 | 1 | — | 0020-helpers.js |
| debounce | 277 | 1 | — | 0020-helpers.js |
| vibrate | 278 | 1 | — | 0020-helpers.js |
| own | 282 | 1 | — | 0020-helpers.js |
| toast | 287 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 300 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 305 | 4 | — | 0020-helpers.js |
| copyText | 311 | 4 | — | 0020-helpers.js |
| openUrl | 315 | 4 | — | 0020-helpers.js |
| manualLang | 329 | 1 | — | 0020-helpers.js |
| manualUrl | 330 | 1 | — | 0020-helpers.js |
| manualPdf | 331 | 1 | — | 0020-helpers.js |
| loadManual | 332 | 11 | — | 0020-helpers.js |
| openManualWeb | 344 | 4 | — | 0020-helpers.js |
| openManual | 349 | 13 | — | 0020-helpers.js |
| renderManual | 362 | 32 | — | 0020-helpers.js |
| manualGo | 394 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 459 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 542 | 1 | — | 0040-settings.js |
| clampText | 543 | 1 | — | 0040-settings.js |
| textFactor | 544 | 1 | — | 0040-settings.js |
| textScale | 545 | 1 | — | 0040-settings.js |
| histScale | 546 | 1 | — | 0040-settings.js |
| wrapMode | 554 | 1 | — | 0040-settings.js |
| wrapChars | 555 | 1 | — | 0040-settings.js |
| applyWrap | 556 | 5 | — | 0040-settings.js |
| applyTextSize | 565 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 581 | 5 | refitT | 0040-settings.js |
| setTextFactor | 588 | 8 | — | 0040-settings.js |
| saveSettings | 627 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 648 | 4 | — | 0050-number-format.js |
| localeFormat | 655 | 11 | — | 0050-number-format.js |
| groupLike | 673 | 14 | — | 0050-number-format.js |
| applyNumFmt | 688 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 707 | 13 | — | 0050-number-format.js |
| isDigit | 720 | 1 | — | 0050-number-format.js |
| ungroupDots | 726 | 4 | — | 0050-number-format.js |
| toInternal | 730 | 10 | — | 0050-number-format.js |
| toDisplay | 741 | 8 | — | 0050-number-format.js |
| mathSource | 752 | 13 | — | 0050-number-format.js |
| commaMath | 766 | 17 | — | 0050-number-format.js |
| decSign | 784 | 1 | — | 0050-number-format.js |
| formatProblem | 786 | 18 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 817 | 8 | — | 0060-pro.js |
| proOffered | 825 | 1 | — | 0060-pro.js |
| hasPro | 826 | 1 | — | 0060-pro.js |
| proGate | 897 | 6 | — | 0060-pro.js |
| maxPrecision | 903 | 1 | — | 0060-pro.js |
| try3dLeft | 913 | 4 | — | 0060-pro.js |
| can3d | 917 | 1 | — | 0060-pro.js |
| TRY3D_LINE | 919 | 1 | — | 0060-pro.js |
| may3d | 921 | 1 | — | 0060-pro.js |
| open3dOk | 923 | 6 | — | 0060-pro.js |
| startTry3d | 929 | 6 | — | 0060-pro.js |
| endTry3d | 936 | 7 | — | 0060-pro.js |
| showTry3d | 943 | 1 | — | 0060-pro.js |
| trycadLeft | 948 | 1 | — | 0060-pro.js |
| trycadMark | 952 | 1 | — | 0060-pro.js |
| trycadWasOn | 953 | 1 | — | 0060-pro.js |
| cadOk | 954 | 12 | — | 0060-pro.js |
| endTrycad | 966 | 6 | — | 0060-pro.js |
| left3d | 974 | 6 | — | 0060-pro.js |
| reviewApi | 1004 | 4 | — | 0060-pro.js |
| reviewRec | 1008 | 1 | — | 0060-pro.js |
| installTime | 1016 | 6 | — | 0060-pro.js |
| reviewWhy | 1023 | 17 | — | 0060-pro.js |
| reviewMoment | 1041 | 6 | — | 0060-pro.js |
| askReview | 1047 | 6 | — | 0060-pro.js |
| reviewNote | 1053 | 1 | — | 0060-pro.js |
| noteUse | 1059 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1064 | 8 | — | 0060-pro.js |
| reviewDone | 1073 | 7 | — | 0060-pro.js |
| decimalsOnly | 1087 | 1 | — | 0060-pro.js |
| optsFor | 1088 | 4 | — | 0060-pro.js |
| addNotes | 1095 | 4 | — | 0060-pro.js |
| exactBeside | 1102 | 4 | — | 0060-pro.js |
| plainerForms | 1106 | 16 | — | 0060-pro.js |
| engineOpts | 1122 | 7 | — | 0060-pro.js |
| timeLimit | 1132 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1152 | 14 | — | 0070-history.js |
| histLineCheck | 1187 | 1 | — | 0070-history.js |
| numberLines | 1200 | 6 | histNo | 0070-history.js |
| ansSkip | 1214 | 1 | — | 0070-history.js |
| setAnsNos | 1223 | 4 | ansNos | 0070-history.js |
| ansOf | 1229 | 13 | — | 0070-history.js |
| ansFollowHistory | 1244 | 12 | — | 0070-history.js |
| ansNowIndex | 1257 | 6 | — | 0070-history.js |
| saveHistoryNow | 1270 | 1 | — | 0070-history.js |
| trimHistory | 1273 | 6 | — | 0070-history.js |
| clip | 1285 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1334 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1340 | 1 | — | 0080-elements-1.js |
| histUser | 1341 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1342 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1368 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1383 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1394 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1416 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1422 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1441 | 1 | — | 0080-elements-1.js |
| pinchApply | 1444 | 9 | — | 0080-elements-1.js |
| freezeLong | 1457 | 9 | — | 0080-elements-1.js |
| thawLong | 1466 | 1 | — | 0080-elements-1.js |
| bindPinch | 1467 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1575 | 1 | — | 0080-elements-1.js |
| makeKey | 1614 | 43 | — | 0080-elements-1.js |
| bindPress | 1660 | 26 | — | 0080-elements-1.js |
| openVarPop | 1689 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1703 | 1 | — | 0080-elements-1.js |
| buildKeypad | 1708 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1756 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 1779 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 1780 | 12 | — | 0080-elements-1.js |
| foldKeys | 1799 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 1815 | 35 | — | 0080-elements-1.js |
| setPage | 1850 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 1863 | 13 | — | 0080-elements-1.js |
| updateToolbar | 1876 | 9 | — | 0080-elements-1.js |
| progOn | 1896 | 1 | — | 0080-elements-1.js |
| progDigitOk | 1897 | 4 | — | 0080-elements-1.js |
| progType | 1902 | 7 | — | 0080-elements-1.js |
| progInt | 1910 | 5 | — | 0080-elements-1.js |
| progParts | 1915 | 11 | — | 0080-elements-1.js |
| progBand | 1927 | 10 | progEl | 0080-elements-1.js |
| progSave | 1937 | 1 | — | 0080-elements-1.js |
| rpnClean | 1953 | 9 | — | 0080-elements-1.js |
| rpnItem | 1963 | 8 | — | 0080-elements-1.js |
| rpnLine | 1972 | 1 | — | 0080-elements-1.js |
| rpnFill | 1974 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 1981 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 1988 | 1 | — | 0080-elements-1.js |
| rpnSave | 1990 | 1 | — | 0080-elements-1.js |
| rpnSnap | 1991 | 1 | — | 0080-elements-1.js |
| rpnKey | 1995 | 7 | — | 0080-elements-1.js |
| rpnArg | 2005 | 14 | — | 0080-elements-1.js |
| rpnWork | 2022 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2032 | 1 | — | 0080-elements-1.js |
| rpnTake | 2033 | 15 | — | 0080-elements-1.js |
| rpnOp | 2048 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2073 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2084 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2095 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2101 | 7 | — | 0080-elements-1.js |
| rpnShown | 2112 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2125 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2156 | 6 | — | 0080-elements-1.js |
| progRefresh | 2163 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2168 | 37 | progSeq | 0080-elements-1.js |
| offerUndo | 2214 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2219 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2237 | 8 | — | 0080-elements-1.js |
| tgt | 2249 | 1 | — | 0080-elements-1.js |
| targetChanged | 2250 | 1 | — | 0080-elements-1.js |
| boxSelected | 2252 | 1 | — | 0080-elements-1.js |
| insert | 2253 | 32 | — | 0080-elements-1.js |
| naturalKey | 2290 | 17 | — | 0080-elements-1.js |
| naturalMove | 2309 | 11 | — | 0080-elements-1.js |
| mlOn | 2327 | 1 | — | 0080-elements-1.js |
| mlLoad | 2328 | 10 | — | 0080-elements-1.js |
| mlSetup | 2339 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2368 | 1 | — | 0080-elements-1.js |
| mlFromField | 2371 | 12 | — | 0080-elements-1.js |
| mlChanged | 2384 | 12 | — | 0080-elements-1.js |
| mlTidy | 2399 | 5 | — | 0080-elements-1.js |
| mlWords | 2405 | 5 | — | 0080-elements-1.js |
| mlTeX | 2415 | 15 | — | 0080-elements-1.js |
| mlInsert | 2431 | 11 | — | 0080-elements-1.js |
| mlAction | 2443 | 9 | — | 0080-elements-1.js |
| action | 2452 | 86 | — | 0080-elements-1.js |
| toggleKeyboard | 2539 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2652 | 14 | — | 0080-elements-1.js |
| autosize | 2666 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2688 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2695 | 15 | — | 0080-elements-1.js |
| revealX | 2710 | 15 | — | 0080-elements-1.js |
| focusExpr | 2725 | 10 | — | 0080-elements-1.js |
| normalizeJa | 2739 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2746 | 12 | — | 0090-elements-2.js |
| normalizeField | 2758 | 7 | — | 0090-elements-2.js |
| noteField | 2775 | 9 | — | 0090-elements-2.js |
| stepField | 2784 | 13 | — | 0090-elements-2.js |
| syncTyping | 2799 | 1 | — | 0090-elements-2.js |
| exprChanged | 2800 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 2821 | 1 | — | 0090-elements-2.js |
| updateMathView | 2825 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 2855 | 8 | — | 0090-elements-2.js |
| mathMarks | 2866 | 9 | — | 0090-elements-2.js |
| naturalSource | 2878 | 8 | — | 0090-elements-2.js |
| revealAt | 2886 | 10 | — | 0090-elements-2.js |
| revealIn | 2897 | 5 | — | 0090-elements-2.js |
| inputNotes | 2931 | 72 | — | 0090-elements-2.js |
| withNotes | 3004 | 10 | — | 0090-elements-2.js |
| previewFor | 3016 | 26 | — | 0090-elements-2.js |
| runPreview | 3042 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3080 | 16 | — | 0090-elements-2.js |
| shownText | 3097 | 6 | — | 0090-elements-2.js |
| displayResult | 3103 | 6 | — | 0090-elements-2.js |
| copyResultText | 3111 | 5 | — | 0090-elements-2.js |
| latexOf | 3119 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3153 | 20 | — | 0090-elements-2.js |
| ungroupText | 3175 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3181 | 4 | — | 0090-elements-2.js |
| resultText | 3185 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3196 | 40 | — | 0090-elements-2.js |
| supText | 3249 | 1 | — | 0090-elements-2.js |
| topApprox | 3251 | 13 | — | 0090-elements-2.js |
| resultLines | 3265 | 7 | — | 0090-elements-2.js |
| hasUnits | 3273 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3278 | 7 | — | 0090-elements-2.js |
| numberNodes | 3288 | 41 | — | 0090-elements-2.js |
| plainInto | 3330 | 13 | — | 0090-elements-2.js |
| groupText | 3349 | 14 | — | 0090-elements-2.js |
| mathWords | 3367 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3431 | 8 | — | 0090-elements-2.js |
| mjLoad | 3445 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3465 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3502 | 7 | — | 0090-elements-2.js |
| showResult | 3509 | 20 | — | 0090-elements-2.js |
| fitLines | 3531 | 27 | — | 0090-elements-2.js |
| mathResult | 3564 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3701 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3702 | 6 | — | 0090-elements-2.js |
| endsOpen | 3709 | 1 | — | 0090-elements-2.js |
| localMessage | 3710 | 13 | — | 0090-elements-2.js |
| sayable | 3731 | 1 | — | 0090-elements-2.js |
| POLE | 3732 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3733 | 1 | — | 0090-elements-2.js |
| typedCall | 3735 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3746 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3759 | 1 | — | 0100-giac-1.js |
| casKind | 3760 | 15 | — | 0100-giac-1.js |
| casRuleForm | 3779 | 11 | — | 0100-giac-1.js |
| casUnsolved | 3791 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 3801 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 3811 | 10 | — | 0100-giac-1.js |
| casHint | 3823 | 13 | — | 0100-giac-1.js |
| casLoad | 3839 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 3843 | 9 | — | 0100-giac-1.js |
| casFailText | 3854 | 1 | — | 0100-giac-1.js |
| casPlain | 3861 | 1 | — | 0100-giac-1.js |
| casShownPlain | 3862 | 1 | — | 0100-giac-1.js |
| casPlainReply | 3867 | 6 | — | 0100-giac-1.js |
| casSame | 3874 | 5 | — | 0100-giac-1.js |
| casNum | 3895 | 6 | — | 0100-giac-1.js |
| casClose | 3903 | 5 | — | 0100-giac-1.js |
| ckVerdict | 3908 | 1 | — | 0100-giac-1.js |
| listOf | 3909 | 1 | — | 0100-giac-1.js |
| casCheck | 3910 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4018 | 5 | — | 0100-giac-1.js |
| casDefinite | 4028 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4080 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4112 | 23 | — | 0100-giac-1.js |
| topSplit | 4136 | 9 | — | 0100-giac-1.js |
| casAngled | 4151 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4157 | 12 | — | 0100-giac-1.js |
| casTry | 4169 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4304 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4323 | 65 | — | 0100-giac-1.js |
| topArgs | 4389 | 10 | — | 0100-giac-1.js |
| engineForm | 4403 | 77 | — | 0100-giac-1.js |
| exactAgain | 4491 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4502 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4539 | 15 | — | 0100-giac-1.js |
| quantityName | 4554 | 1 | — | 0100-giac-1.js |
| dimText | 4556 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4568 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4573 | 25 | — | 0100-giac-1.js |
| showPreview | 4606 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4618 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4619 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4620 | 35 | — | 0100-giac-1.js |
| inchHint | 4658 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4669 | 1 | — | 0100-giac-1.js |
| symbolNote | 4670 | 12 | — | 0100-giac-1.js |
| inchNote | 4682 | 11 | — | 0100-giac-1.js |
| cutMessage | 4694 | 6 | — | 0100-giac-1.js |
| commit | 4713 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4725 | 233 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 4973 | 1 | — | 0100-giac-1.js |
| keptStale | 4974 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 4976 | 1 | — | 0100-giac-1.js |
| flashRecorded | 4980 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 4987 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5031 | 19 | — | 0100-giac-1.js |
| releaseKept | 5052 | 31 | kept | 0100-giac-1.js |
| keptCut | 5088 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5136 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5157 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5167 | 16 | — | 0100-giac-1.js |
| definitionMade | 5183 | 27 | — | 0100-giac-1.js |
| setInput | 5211 | 8 | — | 0100-giac-1.js |
| ansResolved | 5225 | 13 | — | 0110-giac-2.js |
| ansAgain | 5243 | 22 | ansLater | 0110-giac-2.js |
| announce | 5288 | 7 | — | 0110-giac-2.js |
| formBoxes | 5321 | 1 | — | 0110-giac-2.js |
| cfRow | 5323 | 1 | — | 0110-giac-2.js |
| cfCol | 5324 | 1 | — | 0110-giac-2.js |
| cfOp | 5325 | 1 | — | 0110-giac-2.js |
| cfBig | 5326 | 1 | — | 0110-giac-2.js |
| cfT | 5327 | 1 | — | 0110-giac-2.js |
| cfLbl | 5328 | 1 | — | 0110-giac-2.js |
| textWidth | 5428 | 1 | — | 0110-giac-2.js |
| cfTeX | 5430 | 1 | — | 0110-giac-2.js |
| renderTeX | 5431 | 4 | — | 0110-giac-2.js |
| scanBox | 5439 | 11 | — | 0110-giac-2.js |
| boxText | 5451 | 5 | — | 0110-giac-2.js |
| isName | 5456 | 1 | — | 0110-giac-2.js |
| asUnknown | 5459 | 5 | — | 0110-giac-2.js |
| formUnknown | 5467 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5469 | 9 | — | 0110-giac-2.js |
| formVar | 5479 | 5 | — | 0110-giac-2.js |
| formValue | 5484 | 10 | — | 0110-giac-2.js |
| eqNames | 5495 | 4 | — | 0110-giac-2.js |
| countEq | 5499 | 1 | — | 0110-giac-2.js |
| formProblems | 5501 | 36 | — | 0110-giac-2.js |
| formMissing | 5538 | 9 | — | 0110-giac-2.js |
| openForm | 5548 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5669 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5731 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5755 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 5805 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 5809 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 5844 | 7 | — | 0110-giac-2.js |
| showCellPos | 5851 | 5 | — | 0110-giac-2.js |
| matrixExpr | 5856 | 26 | — | 0110-giac-2.js |
| equationsLayout | 5884 | 10 | — | 0110-giac-2.js |
| saveEqCells | 5894 | 1 | — | 0110-giac-2.js |
| buildEquations | 5895 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 5929 | 2 | — | 0110-giac-2.js |
| removeEquation | 5931 | 10 | — | 0110-giac-2.js |
| eqVarNames | 5942 | 6 | — | 0110-giac-2.js |
| eqSide | 5949 | 5 | — | 0110-giac-2.js |
| solveExpr | 5954 | 13 | — | 0110-giac-2.js |
| matrixProblem | 5968 | 4 | — | 0110-giac-2.js |
| closeForm | 5972 | 11 | editTarget | 0110-giac-2.js |
| formNext | 5984 | 4 | — | 0110-giac-2.js |
| focusBox | 5991 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6000 | 11 | — | 0110-giac-2.js |
| formEnter | 6014 | 17 | — | 0110-giac-2.js |
| formChanged | 6031 | 63 | — | 0110-giac-2.js |
| revealResult | 6098 | 14 | — | 0110-giac-2.js |
| formInsert | 6113 | 17 | — | 0110-giac-2.js |
| formCalculate | 6130 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6155 | 8 | — | 0110-giac-2.js |
| formRestore | 6163 | 8 | — | 0110-giac-2.js |
| formRemember | 6172 | 19 | — | 0110-giac-2.js |
| keepDraft | 6194 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6199 | 5 | — | 0110-giac-2.js |
| formStep | 6205 | 14 | — | 0110-giac-2.js |
| formClear | 6219 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6230 | 23 | — | 0110-giac-2.js |
| matrixCells | 6254 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6264 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6277 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6294 | 6 | — | 0110-giac-2.js |
| pasteValue | 6302 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6310 | 10 | — | 0110-giac-2.js |
| pastedValues | 6321 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6332 | 48 | — | 0110-giac-2.js |
| pastedExpr | 6387 | 8 | — | 0110-giac-2.js |
| pasteToHistory | 6395 | 26 | — | 0110-giac-2.js |
| undoPasteToHistory | 6421 | 27 | — | 0110-giac-2.js |
| parseBlock | 6448 | 17 | — | 0110-giac-2.js |
| formPaste | 6465 | 42 | — | 0110-giac-2.js |
| splitTop | 6509 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6520 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6563 | 8 | — | 0110-giac-2.js |
| hasX | 6577 | 1 | — | 0110-giac-2.js |
| hasVar | 6578 | 1 | — | 0110-giac-2.js |
| r6 | 6579 | 1 | — | 0110-giac-2.js |
| eqVars | 6580 | 4 | — | 0110-giac-2.js |
| formGraphable | 6584 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6604 | 11 | — | 0110-giac-2.js |
| around | 6615 | 1 | — | 0110-giac-2.js |
| pairText | 6616 | 1 | — | 0110-giac-2.js |
| formGraph | 6617 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6701 | 11 | — | 0120-giac-3.js |
| plotSystem | 6713 | 15 | — | 0120-giac-3.js |
| matrixRows | 6739 | 15 | — | 0120-giac-3.js |
| graphRoute | 6754 | 32 | — | 0120-giac-3.js |
| graphOf | 6786 | 23 | — | 0120-giac-3.js |
| graphLabel | 6810 | 2 | — | 0120-giac-3.js |
| plottable | 6817 | 3 | — | 0120-giac-3.js |
| updateNextBox | 6826 | 1 | — | 0120-giac-3.js |
| beforeClose | 6828 | 4 | — | 0120-giac-3.js |
| selectBox | 6834 | 17 | — | 0120-giac-3.js |
| firstPart | 6853 | 5 | — | 0120-giac-3.js |
| lineRefs | 6865 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 6866 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 6888 | 16 | — | 0120-giac-3.js |
| insertText | 6907 | 7 | — | 0120-giac-3.js |
| wrapValue | 6914 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 6928 | 7 | — | 0120-giac-3.js |
| roundHowText | 6936 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 6942 | 20 | — | 0120-giac-3.js |
| approxDecimal | 6967 | 4 | — | 0120-giac-3.js |
| halfUlp | 6972 | 5 | — | 0120-giac-3.js |
| applyUnc | 6979 | 9 | — | 0120-giac-3.js |
| settlePM | 6992 | 1 | — | 0120-giac-3.js |
| settleUnc | 6997 | 14 | — | 0120-giac-3.js |
| pmRight | 7029 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7030 | 1 | — | 0120-giac-3.js |
| lossKind | 7031 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7046 | 1 | — | 0120-giac-3.js |
| lossFound | 7049 | 17 | — | 0120-giac-3.js |
| settleLoss | 7068 | 31 | — | 0120-giac-3.js |
| lossPreview | 7101 | 6 | — | 0120-giac-3.js |
| decParts | 7108 | 6 | — | 0120-giac-3.js |
| sigDigits | 7115 | 1 | — | 0120-giac-3.js |
| roundSig | 7117 | 12 | — | 0120-giac-3.js |
| decAgree | 7130 | 7 | — | 0120-giac-3.js |
| curPrecision | 7138 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7142 | 1 | — | 0120-giac-3.js |
| ansBack | 7158 | 10 | ansLater | 0120-giac-3.js |
| hpGet | 7172 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7174 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7178 | 5 | — | 0120-giac-3.js |
| refApprox | 7184 | 10 | — | 0120-giac-3.js |
| refineRefs | 7198 | 19 | — | 0120-giac-3.js |
| endsWithValue | 7229 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7241 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7247 | 4 | — | 0120-giac-3.js |
| insertResult | 7252 | 32 | tapRef | 0120-giac-3.js |
| addTapMark | 7286 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7295 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7297 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7303 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7304 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7312 | 1 | — | 0120-giac-3.js |
| renderHistory | 7320 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7359 | 4 | — | 0120-giac-3.js |
| drawOlder | 7363 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7378 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7382 | 12 | — | 0120-giac-3.js |
| historyItem | 7395 | 52 | — | 0120-giac-3.js |
| fitResultBox | 7449 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7475 | 16 | — | 0120-giac-3.js |
| oneItems | 7496 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7497 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7498 | 11 | — | 0120-giac-3.js |
| oneLines | 7509 | 14 | — | 0120-giac-3.js |
| edgeFade | 7525 | 6 | — | 0120-giac-3.js |
| fadeSel | 7535 | 1 | — | 0120-giac-3.js |
| fadesIn | 7536 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7549 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7558 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7584 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7635 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7636 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7644 | 32 | sheetResolve | 0120-giac-3.js |
| historyMenu | 7676 | 89 | — | 0120-giac-3.js |
| functionOfX | 7768 | 8 | — | 0120-giac-3.js |
| outerParens | 7777 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 7796 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 7855 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 7865 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 7875 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 7888 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 7892 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 7904 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 7915 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 7918 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 7938 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 7944 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 7945 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 7952 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 7979 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 7999 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8109 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8151 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8340 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8405 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8437 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8457 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9569 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9581 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9604 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9607 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9611 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9628 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9629 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9641 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9652 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 9714 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 9753 | 112 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 9866 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 9908 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 9915 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 9916 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 9929 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 9930 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 9931 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 9937 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 9963 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 9971 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10037 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10079 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10088 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10097 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10106 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10116 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10130 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10146 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10151 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10163 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10164 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10165 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10166 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10170 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10173 | 7 | — | 0150-a-line-of-the.js |
| ansIdx | 10181 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10182 | 9 | — | 0150-a-line-of-the.js |
| snapEntry | 10194 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10195 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10197 | 26 | — | 0150-a-line-of-the.js |
| editDependents | 10225 | 12 | — | 0150-a-line-of-the.js |
| isAnsNow | 10240 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10241 | 10 | — | 0150-a-line-of-the.js |
| redrawEntries | 10251 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10264 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10298 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10310 | 91 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10402 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10411 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10428 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10437 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10458 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10464 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10485 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10491 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10501 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10516 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10548 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10553 | 36 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 10590 | 9 | undoText | 0150-a-line-of-the.js |
| panel | 10603 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 10647 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 10714 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 10722 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 10742 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 10747 | 14 | — | 0160-examples.js |
| runStarter | 10761 | 6 | nextOpts | 0160-examples.js |
| useExample | 10909 | 5 | — | 0160-examples.js |
| openExamples | 10914 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 10948 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 10983 | 7 | — | 0170-catalogs.js |
| catName | 11027 | 1 | — | 0170-catalogs.js |
| openCatalog | 11162 | 73 | — | 0170-catalogs.js |
| catalogRow | 11235 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11268 | 11 | — | 0170-catalogs.js |
| useItem | 11279 | 5 | — | 0170-catalogs.js |
| unitText | 11321 | 5 | — | 0170-catalogs.js |
| loadSugData | 11326 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11333 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11361 | 11 | — | 0170-catalogs.js |
| lookupUnit | 11372 | 15 | — | 0170-catalogs.js |
| unitsIn | 11389 | 14 | — | 0170-catalogs.js |
| unitNote | 11403 | 1 | — | 0170-catalogs.js |
| conversionChips | 11405 | 13 | — | 0170-catalogs.js |
| nameChips | 11420 | 38 | — | 0170-catalogs.js |
| unitCategory | 11459 | 4 | — | 0170-catalogs.js |
| showSuggest | 11463 | 11 | — | 0170-catalogs.js |
| applySuggest | 11475 | 15 | — | 0170-catalogs.js |
| ARG_WORDS | 11495 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11535 | 62 | — | 0170-catalogs.js |
| argContext | 11602 | 18 | — | 0170-catalogs.js |
| updateArgHint | 11620 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 11655 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 11683 | 1 | — | 0180-plot.js |
| topParts | 11685 | 12 | — | 0180-plot.js |
| topEquals | 11698 | 9 | — | 0180-plot.js |
| lineItems | 11710 | 28 | — | 0180-plot.js |
| equal2dKey | 11742 | 1 | — | 0180-plot.js |
| equal2dFor | 11743 | 9 | — | 0180-plot.js |
| plotItems | 11752 | 7 | — | 0180-plot.js |
| boxKind | 11760 | 1 | — | 0180-plot.js |
| tRange | 11762 | 1 | — | 0180-plot.js |
| sampleCurve | 11764 | 27 | — | 0180-plot.js |
| marchCells | 11793 | 48 | — | 0180-plot.js |
| gridAxis | 11841 | 1 | — | 0180-plot.js |
| computeImplicit | 11843 | 45 | — | 0180-plot.js |
| implicitWindow | 11889 | 8 | — | 0180-plot.js |
| shownExpr | 11900 | 1 | — | 0180-plot.js |
| setItems | 11901 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 11938 | 1 | — | 0190-sliders.js |
| sliderLetters | 11940 | 13 | — | 0190-sliders.js |
| withSliders | 11954 | 4 | — | 0190-sliders.js |
| sliderOf | 11961 | 9 | — | 0190-sliders.js |
| sliderSet | 11970 | 5 | — | 0190-sliders.js |
| sliderNum | 11976 | 5 | — | 0190-sliders.js |
| sliderValues | 11981 | 5 | — | 0190-sliders.js |
| sliderShown | 11986 | 1 | — | 0190-sliders.js |
| sliderBox | 11989 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12115 | 22 | — | 0190-sliders.js |
| sliderGif | 12139 | 39 | — | 0190-sliders.js |
| frameWithBand | 12179 | 12 | — | 0190-sliders.js |
| closedCurve | 12193 | 6 | — | 0190-sliders.js |
| selfCrossings | 12205 | 35 | — | 0190-sliders.js |
| crossesItself | 12240 | 38 | — | 0190-sliders.js |
| overlapShare | 12281 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12317 | 1 | — | 0190-sliders.js |
| curveValue | 12318 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12332 | 23 | — | 0190-sliders.js |
| computeCurves | 12355 | 9 | — | 0190-sliders.js |
| curvesBox | 12365 | 8 | — | 0190-sliders.js |
| drawCurves | 12373 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12393 | 10 | — | 0190-sliders.js |
| openPlot | 12403 | 174 | — | 0190-sliders.js |
| openPlotWith | 12585 | 30 | — | 0190-sliders.js |
| askEngine | 12621 | 4 | — | 0190-sliders.js |
| numValue | 12629 | 4 | — | 0190-sliders.js |
| exactText | 12634 | 4 | — | 0190-sliders.js |
| applyPending | 12639 | 35 | — | 0190-sliders.js |
| compute | 12674 | 84 | — | 0190-sliders.js |
| autoView | 12758 | 50 | — | 0190-sliders.js |
| ctlRoom | 12809 | 4 | — | 0190-sliders.js |
| withoutRoom | 12814 | 5 | — | 0190-sliders.js |
| gifRoom | 12820 | 5 | — | 0190-sliders.js |
| niceStep | 12825 | 6 | — | 0190-sliders.js |
| engineNum | 12832 | 3 | — | 0190-sliders.js |
| fmt | 12836 | 7 | — | 0190-sliders.js |
| gridValues | 12845 | 8 | — | 0190-sliders.js |
| viewOk | 12854 | 4 | — | 0190-sliders.js |
| draw | 12858 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 12969 | 27 | — | 0190-sliders.js |
| shortValue | 12998 | 10 | — | 0190-sliders.js |
| zoom | 13008 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13039 | 134 | — | 0190-sliders.js |
| showPoint | 13173 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13199 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13245 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13246 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13251 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13267 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13271 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13272 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13287 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13313 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13320 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13335 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13376 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13380 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13381 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13383 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13392 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13403 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13414 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13425 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13449 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13462 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13483 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13490 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13497 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13516 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13534 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13536 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13549 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13576 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13578 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13583 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 13596 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 13604 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 13606 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 13625 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 13648 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 13654 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 13661 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 13680 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 13706 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 13718 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 13731 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 13738 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 13739 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 13741 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 13742 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 13748 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 13765 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 13792 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 13859 | 56 | — | 0230-area.js |
| syncAreaBox | 13916 | 8 | — | 0230-area.js |
| setAreaOpen | 13926 | 11 | — | 0230-area.js |
| revToggled | 13939 | 11 | — | 0230-area.js |
| revFailed | 13958 | 6 | — | 0230-area.js |
| revLit | 13964 | 1 | — | 0230-area.js |
| revTo3d | 13965 | 25 | — | 0230-area.js |
| revHint | 13992 | 5 | — | 0230-area.js |
| revReady | 13999 | 7 | — | 0230-area.js |
| buildShapes | 14010 | 27 | — | 0230-area.js |
| buildShapes2d | 14037 | 1 | — | 0230-area.js |
| drawShape2d | 14040 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14051 | 19 | — | 0230-area.js |
| areaG | 14070 | 1 | — | 0230-area.js |
| areaTyped | 14074 | 1 | — | 0230-area.js |
| areaPairChanged | 14075 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14142 | 16 | — | 0230-area.js |
| findCrossings | 14160 | 32 | — | 0230-area.js |
| niceNumber | 14194 | 14 | — | 0230-area.js |
| short | 14208 | 1 | — | 0230-area.js |
| numberPart | 14210 | 4 | — | 0230-area.js |
| splitRoots | 14215 | 8 | — | 0230-area.js |
| computeArea | 14226 | 9 | — | 0230-area.js |
| areaKey | 14236 | 4 | — | 0230-area.js |
| showAreaMode | 14240 | 7 | — | 0230-area.js |
| setAreaMode | 14247 | 11 | — | 0230-area.js |
| revealArea | 14259 | 9 | — | 0230-area.js |
| computeAreaOnly | 14269 | 72 | — | 0230-area.js |
| numberPartVec | 14341 | 1 | — | 0230-area.js |
| seriesY | 14344 | 11 | — | 0230-area.js |
| drawArea | 14355 | 88 | — | 0230-area.js |
| fmtK | 14444 | 5 | — | 0230-area.js |
| revState | 14450 | 4 | — | 0230-area.js |
| revUndoable | 14454 | 12 | — | 0230-area.js |
| revRestore | 14466 | 7 | — | 0230-area.js |
| revOpen | 14474 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14493 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14494 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14496 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14499 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14508 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14511 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14523 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14557 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14564 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14572 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 14592 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 14602 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 14606 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 14661 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 14663 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 14801 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 14828 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 14907 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15049 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15081 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15094 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15110 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15111 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15113 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15125 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15138 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15145 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15149 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15160 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15366 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15383 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15549 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15567 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15570 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 15594 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 15614 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 15621 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 15646 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 15659 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 15725 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 15838 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 15873 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 15886 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 15915 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 15937 | 1 | — | 0260-volume.js |
| shapeTo3d | 15939 | 7 | — | 0260-volume.js |
| buildVolume3d | 15946 | 141 | — | 0260-volume.js |
| volumeAuto | 16089 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16101 | 5 | — | 0260-volume.js |
| drawSphere | 16108 | 25 | — | 0260-volume.js |
| clearVolume | 16134 | 8 | — | 0260-volume.js |
| setVolumeShade | 16144 | 14 | — | 0260-volume.js |
| solidNow | 16166 | 7 | — | 0260-volume.js |
| showSolidValues | 16173 | 17 | — | 0260-volume.js |
| solidRefresh | 16191 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16196 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16203 | 30 | — | 0260-volume.js |
| volumeSetup | 16234 | 10 | — | 0260-volume.js |
| realRegion | 16254 | 9 | — | 0260-volume.js |
| findRealRegion | 16263 | 58 | — | 0260-volume.js |
| signChanges | 16322 | 9 | — | 0260-volume.js |
| polar | 16331 | 1 | — | 0260-volume.js |
| regionExpr | 16334 | 6 | — | 0260-volume.js |
| regionNumeric | 16342 | 10 | — | 0260-volume.js |
| regionDigits | 16353 | 1 | — | 0260-volume.js |
| regionExact | 16359 | 1 | — | 0260-volume.js |
| regionIntegral | 16362 | 9 | — | 0260-volume.js |
| aboutValue | 16372 | 1 | — | 0260-volume.js |
| computeVolume | 16375 | 32 | — | 0260-volume.js |
| encOffer | 16410 | 9 | — | 0260-volume.js |
| computeSurface | 16421 | 64 | — | 0260-volume.js |
| encD | 16508 | 1 | — | 0260-volume.js |
| encGrid | 16510 | 5 | — | 0260-volume.js |
| encParts | 16516 | 22 | — | 0260-volume.js |
| encEdge | 16540 | 14 | — | 0260-volume.js |
| nearSimples | 16555 | 12 | — | 0260-volume.js |
| nearSimple | 16567 | 1 | — | 0260-volume.js |
| shiftSq | 16569 | 1 | — | 0260-volume.js |
| encValues | 16571 | 1 | — | 0260-volume.js |
| encRound | 16573 | 39 | — | 0260-volume.js |
| encRect | 16614 | 33 | — | 0260-volume.js |
| encSum | 16649 | 28 | — | 0260-volume.js |
| encNumeric | 16679 | 6 | — | 0260-volume.js |
| encText | 16686 | 12 | — | 0260-volume.js |
| encExpr | 16700 | 13 | — | 0260-volume.js |
| encIntegral | 16715 | 20 | — | 0260-volume.js |
| encRegion | 16738 | 34 | — | 0260-volume.js |
| computeEnclosed | 16773 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 16862 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 16863 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 16877 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 16894 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 16896 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 16995 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17067 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17084 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17084 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17086 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17093 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17108 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17116 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17122 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17156 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17166 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17177 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17261 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17267 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17285 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17358 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17360 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17369 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17394 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17425 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17491 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17511 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17524 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17535 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17536 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17542 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 17592 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 17593 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 17599 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 17623 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 17632 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 17663 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 17670 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 17673 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 17680 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 17698 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 17702 | 13 | — | 0290-3d-plot-1.js |
| viridis | 17717 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 17722 | 1 | — | 0290-3d-plot-1.js |
| build3d | 17723 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 17898 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 17911 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 17961 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 17969 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 17985 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18019 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18037 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18038 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18045 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18051 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18063 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18068 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18083 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18102 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18123 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18173 | 10 | — | 0290-3d-plot-1.js |
| labText | 18184 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18187 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18188 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18199 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18214 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18219 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18238 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18253 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18282 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18284 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18286 | 1 | — | 0290-3d-plot-1.js |
| digits | 18288 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18298 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18302 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18309 | 29 | — | 0290-3d-plot-1.js |
| digText | 18339 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18348 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18350 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18352 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18356 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18368 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18448 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18457 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18473 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18480 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 18644 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 18671 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 18700 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 18721 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 18733 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 18746 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 18759 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 18819 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 18822 | 12 | — | 0290-3d-plot-1.js |
| specRims | 18851 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 18929 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 18960 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19002 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19048 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19055 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19061 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19070 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19075 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19081 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19082 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19083 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19087 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19088 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19089 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19097 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19149 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19173 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19230 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19260 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19291 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19315 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19322 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19377 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19384 | 177 | — | 0300-3d-plot-2.js |
| matLook | 19595 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 19614 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 19657 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 19660 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 19661 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 19663 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 19667 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 19673 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 19788 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 19836 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 19856 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 19991 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20004 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20061 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20182 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20347 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20390 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 20590 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 20611 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 20613 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 20624 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 20643 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 20674 | 1 | — | 0310-3d-plot-3.js |
| pp | 20676 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 20679 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 20686 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 20696 | 5 | — | 0310-3d-plot-3.js |
| earClip | 20703 | 32 | — | 0310-3d-plot-3.js |
| revolve | 20741 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 20781 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 20789 | 5 | — | 0310-3d-plot-3.js |
| extrude | 20796 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 20826 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 20828 | 5 | — | 0310-3d-plot-3.js |
| headPts | 20835 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 20852 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 20866 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 20941 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21056 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21126 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21155 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21208 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21233 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21292 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21304 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21556 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21560 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22343 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22356 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22377 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22408 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 22628 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 22629 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 22631 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 22640 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 22641 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 22643 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 22646 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 22647 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 22653 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 22664 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 22665 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 22678 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 22711 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 22723 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 22743 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 22766 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 22790 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 22811 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 22826 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 22846 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 22871 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 22881 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 22904 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 22933 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23454 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23460 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23462 | 16 | — | 0340-solid-from-a-profile.js |
| pfShape | 23479 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23537 | 2 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23540 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23552 | 186 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 23745 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 23748 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 23751 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 23752 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 23753 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 23779 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 23786 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 23798 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 23807 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 23827 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 23850 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 23856 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 23860 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 23879 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 23917 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 23961 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 23995 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 23997 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 23998 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24004 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24006 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24018 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24031 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24043 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24054 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24073 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24086 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24108 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24115 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24127 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24132 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24177 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24205 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24220 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24257 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24325 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24534 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24555 | 14 | — | 0380-user-definitions.js |
| noteNames | 24570 | 10 | — | 0380-user-definitions.js |
| defineAgain | 24582 | 20 | — | 0380-user-definitions.js |
| openDefs | 24602 | 148 | — | 0380-user-definitions.js |
| updateVarsBtn | 24751 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 24759 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 24777 | 9 | — | 0390-exchange-rates.js |
| openRates | 24786 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 24820 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 24827 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 24838 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 24848 | 16 | — | 0400-history-search-selection.js |
| openHistSelect | 24883 | 15 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 24898 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 24909 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 24920 | 10 | selLast | 0400-history-search-selection.js |
| updateSelected | 24930 | 33 | selSeq | 0400-history-search-selection.js |
| answerNumber | 24966 | 12 | — | 0400-history-search-selection.js |
| valueNumber | 24979 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 24986 | 12 | — | 0400-history-search-selection.js |
| selMore | 24998 | 29 | — | 0400-history-search-selection.js |
| numbersTo | 25028 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25033 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25044 | 4 | — | 0400-history-search-selection.js |
| tableAnswer | 25048 | 10 | — | 0400-history-search-selection.js |
| tableExpr | 25061 | 5 | — | 0400-history-search-selection.js |
| copySelectedTable | 25066 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25091 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25116 | 12 | — | 0410-memory-keys.js |
| showMemory | 25128 | 4 | — | 0410-memory-keys.js |
| memOp | 25132 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statsWith | 25182 | 6 | — | 0420-what-is-new.js |
| NEWS | 25191 | 9 | — | 0420-what-is-new.js |
| tryTextbook | 25201 | 5 | — | 0420-what-is-new.js |
| closeNews | 25208 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25209 | 20 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25244 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25267 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25268 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25271 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25282 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25284 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25313 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25323 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25328 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25337 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25387 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 25389 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 25405 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 25414 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 25422 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 25434 | 9 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 25449 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 25456 | 14 | — | 0430-display-digits-per-screen.js |
| seenExact | 25472 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 25475 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 25481 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 25490 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 25500 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 25511 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 25534 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 25555 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 25556 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 25570 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 25576 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 25582 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 25597 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtNum | 25697 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 25725 | 4 | — | 0440-everyday-calculations.js |
| decOf | 25734 | 3 | — | 0440-everyday-calculations.js |
| decAlign | 25737 | 1 | — | 0440-everyday-calculations.js |
| decAdd | 25738 | 1 | — | 0440-everyday-calculations.js |
| decMul | 25739 | 1 | — | 0440-everyday-calculations.js |
| decNeg | 25740 | 1 | — | 0440-everyday-calculations.js |
| decCmp | 25741 | 1 | — | 0440-everyday-calculations.js |
| decDivText | 25744 | 7 | — | 0440-everyday-calculations.js |
| decText | 25753 | 6 | — | 0440-everyday-calculations.js |
| decShown | 25759 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 25764 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 25765 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 25766 | 7 | — | 0440-everyday-calculations.js |
| numBox | 25775 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 25780 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 25791 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 25798 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 25822 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 25825 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 25842 | 18 | — | 0440-everyday-calculations.js |
| exprNum | 25865 | 1 | — | 0440-everyday-calculations.js |
| exprIn | 25866 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 25871 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 25874 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 25877 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 25881 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 25892 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 25911 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26126 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26144 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26146 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26154 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26157 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26166 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26173 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26180 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26208 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26209 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26213 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26225 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26239 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26301 | 25 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 26330 | 67 | — | 0440-everyday-calculations.js |
| splitExact | 26405 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 26418 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 26451 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 26514 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 26516 | 30 | — | 0440-everyday-calculations.js |
| investLine | 26552 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 26559 | 1 | — | 0445-everyday-calculations-2.js |
| money | 26561 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 26562 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 26563 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 26565 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 26566 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 26568 | 8 | — | 0445-everyday-calculations-2.js |
| countExact | 26580 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 26586 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 26589 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 26590 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 26594 | 52 | — | 0445-everyday-calculations-2.js |
| buyLine | 26648 | 9 | — | 0445-everyday-calculations-2.js |
| buyLines | 26657 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 26667 | 84 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 26757 | 66 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 26825 | 41 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 26868 | 68 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 26937 | 33 | — | 0445-everyday-calculations-2.js |
| fxRate | 26974 | 7 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 26981 | 50 | — | 0445-everyday-calculations-2.js |
| eraOf | 27035 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27042 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27044 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27064 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27065 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27066 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27068 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27071 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27072 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27118 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27133 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27137 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27143 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27149 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27195 | 1 | — | 0450-conversion.js |
| fuelFrom | 27196 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27199 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27218 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27220 | 5 | — | 0460-statistics-1.js |
| statNum | 27226 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27241 | 5 | — | 0460-statistics-1.js |
| statVal | 27250 | 4 | — | 0460-statistics-1.js |
| statPlain | 27261 | 16 | — | 0460-statistics-1.js |
| statTextTo | 27282 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 27294 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 27305 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 27318 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 27325 | 4 | — | 0460-statistics-1.js |
| statMedian | 27335 | 1 | — | 0460-statistics-1.js |
| statSum | 27339 | 5 | — | 0460-statistics-1.js |
| statOne | 27345 | 17 | — | 0460-statistics-1.js |
| allSame | 27365 | 1 | — | 0460-statistics-1.js |
| statLine | 27368 | 17 | — | 0460-statistics-1.js |
| statR2 | 27387 | 10 | — | 0460-statistics-1.js |
| statModels | 27398 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 27517 | 5 | — | 0460-statistics-1.js |
| noteExpand | 27527 | 14 | — | 0460-statistics-1.js |
| slipKey | 27569 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 27571 | 155 | — | 0460-statistics-1.js |
| importDecode | 27741 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 27758 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 27779 | 7 | — | 0460-statistics-1.js |
| importParse | 27787 | 33 | — | 0460-statistics-1.js |
| importFailText | 27820 | 9 | — | 0460-statistics-1.js |
| messageSheet | 27831 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 27846 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 27921 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 27946 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 27952 | 2 | — | 0460-statistics-1.js |
| noteWord | 27955 | 1 | — | 0460-statistics-1.js |
| noteUses | 27957 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 27966 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 28617 | 9 | — | 0460-statistics-1.js |
| DISTS | 28627 | 7 | — | 0460-statistics-1.js |
| distCheck | 28636 | 7 | — | 0460-statistics-1.js |
| distPdf | 28644 | 14 | — | 0460-statistics-1.js |
| distMoments | 28659 | 7 | — | 0470-statistics-2.js |
| distRange | 28666 | 8 | — | 0470-statistics-2.js |
| distExpr | 28677 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 28694 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 28737 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 28765 | 15 | — | 0470-statistics-2.js |
| niceTicks | 28781 | 8 | — | 0470-statistics-2.js |
| tickNum | 28789 | 1 | — | 0470-statistics-2.js |
| binStep | 28793 | 10 | — | 0470-statistics-2.js |
| statPoly | 28804 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 28825 | 1 | — | 0470-statistics-2.js |
| fitLocked | 28827 | 1 | — | 0470-statistics-2.js |
| openStatsTool | 28828 | 695 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 29523 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 29886 | 1 | — | 0480-tools-1.js |
| toolMatches | 29887 | 6 | — | 0480-tools-1.js |
| toolTexts | 29898 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 29911 | 1 | — | 0480-tools-1.js |
| loadIT0 | 29920 | 4 | — | 0480-tools-1.js |
| toolMoment | 29929 | 1 | — | 0480-tools-1.js |
| toolCopy | 29930 | 1 | — | 0480-tools-1.js |
| toolKeep | 29931 | 1 | — | 0480-tools-1.js |
| toolMemo | 29933 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 29934 | 1 | — | 0480-tools-1.js |
| itApi | 29935 | 8 | — | 0480-tools-1.js |
| loadCAD | 29944 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 29950 | 4 | — | 0480-tools-1.js |
| cadApi | 29954 | 12 | — | 0480-tools-1.js |
| openCAD | 29966 | 4 | — | 0480-tools-1.js |
| pickCad | 29972 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 29997 | 8 | — | 0480-tools-1.js |
| cadArrived | 30005 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30032 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30035 | 4 | — | 0480-tools-1.js |
| arApi | 30041 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30048 | 3 | — | 0480-tools-1.js |
| loadTech | 30054 | 4 | — | 0480-tools-1.js |
| jsonOf | 30058 | 1 | — | 0480-tools-1.js |
| techApi | 30059 | 23 | — | 0480-tools-1.js |
| openTech | 30082 | 3 | — | 0480-tools-1.js |
| addToolLine | 30087 | 11 | histPinned | 0480-tools-1.js |
| openToolLine | 30098 | 1 | — | 0480-tools-1.js |
| itKindOf | 30103 | 10 | — | 0480-tools-1.js |
| itWork | 30113 | 4 | — | 0480-tools-1.js |
| itPreview | 30118 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 30126 | 6 | — | 0480-tools-1.js |
| updateItBand | 30135 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30151 | 3 | — | 0480-tools-1.js |
| useTool | 30154 | 11 | — | 0480-tools-1.js |
| toolRow | 30165 | 5 | — | 0480-tools-1.js |
| openTools | 30170 | 34 | — | 0480-tools-1.js |
| PH_CATS | 30213 | 2 | — | 0480-tools-1.js |
| PV | 30216 | 23 | — | 0480-tools-1.js |
| PHYS | 30241 | 144 | — | 0480-tools-1.js |
| sigDigits | 30386 | 8 | — | 0480-tools-1.js |
| sigRound | 30396 | 13 | — | 0480-tools-1.js |
| unitShow | 30410 | 1 | — | 0480-tools-1.js |
| supNum | 30411 | 1 | — | 0480-tools-1.js |
| unitDim | 30414 | 8 | — | 0480-tools-1.js |
| physValue | 30424 | 11 | — | 0480-tools-1.js |
| physParse | 30436 | 6 | — | 0480-tools-1.js |
| physSolve | 30443 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 30483 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 30680 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 30681 | 1 | — | 0480-tools-1.js |
| prRng | 30684 | 5 | — | 0480-tools-1.js |
| prGcd | 30689 | 1 | — | 0480-tools-1.js |
| prQ | 30690 | 1 | — | 0480-tools-1.js |
| prQtext | 30691 | 1 | — | 0480-tools-1.js |
| prPoly | 30694 | 9 | — | 0480-tools-1.js |
| prMake | 30704 | 75 | — | 0480-tools-1.js |
| prSteps | 30780 | 1 | — | 0480-tools-1.js |
| prAsk | 30781 | 6 | — | 0480-tools-1.js |
| prAnswer | 30788 | 8 | — | 0480-tools-1.js |
| prParts | 30797 | 7 | — | 0480-tools-1.js |
| prJudge | 30805 | 23 | — | 0480-tools-1.js |
| prHint | 30829 | 11 | — | 0480-tools-1.js |
| prRedo | 30840 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 30841 | 1 | — | 0480-tools-1.js |
| prRedoDel | 30842 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 30846 | 2 | — | 0480-tools-1.js |
| prIsIT | 30848 | 1 | — | 0480-tools-1.js |
| prSub | 30849 | 1 | — | 0480-tools-1.js |
| prGroup4 | 30850 | 1 | — | 0480-tools-1.js |
| prMakeIT | 30851 | 76 | — | 0480-tools-1.js |
| prAskIT | 30927 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 30953 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 30965 | 18 | — | 0480-tools-1.js |
| prHintIT | 30984 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31012 | 32 | — | 0480-tools-1.js |
| itGoName | 31160 | 6 | — | 0490-tools-2.js |
| itGo | 31166 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31171 | 23 | — | 0490-tools-2.js |
| openITIndex | 31194 | 12 | — | 0490-tools-2.js |
| prPrintPage | 31208 | 13 | — | 0490-tools-2.js |
| prPrint | 31221 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 31231 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 31341 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 31425 | 1 | — | 0490-tools-2.js |
| cardOf | 31434 | 1 | — | 0490-tools-2.js |
| levelName | 31435 | 1 | — | 0490-tools-2.js |
| openLearn | 31436 | 29 | — | 0490-tools-2.js |
| cardGraph | 31466 | 34 | — | 0490-tools-2.js |
| cardExample | 31501 | 18 | — | 0490-tools-2.js |
| cardSection | 31519 | 1 | — | 0490-tools-2.js |
| openCard | 31521 | 34 | — | 0490-tools-2.js |
| autoArgs | 31556 | 10 | — | 0490-tools-2.js |
| openAutoCard | 31566 | 27 | — | 0490-tools-2.js |
| keyWhere | 31597 | 8 | — | 0490-tools-2.js |
| howShown | 31605 | 1 | — | 0490-tools-2.js |
| howGo | 31606 | 1 | — | 0490-tools-2.js |
| howRow | 31607 | 9 | — | 0490-tools-2.js |
| cardForLine | 31617 | 24 | — | 0490-tools-2.js |
| cardKeys | 31642 | 1 | — | 0490-tools-2.js |
| cardHow | 31647 | 7 | — | 0490-tools-2.js |
| lsE | 31655 | 1 | — | 0490-tools-2.js |
| lsS | 31656 | 1 | — | 0490-tools-2.js |
| lessonFill | 31667 | 10 | — | 0490-tools-2.js |
| prHow | 31678 | 1 | — | 0490-tools-2.js |
| unitSheet | 31681 | 10 | — | 0490-tools-2.js |
| newestLine | 31694 | 1 | — | 0490-tools-2.js |
| openToolId | 31695 | 1 | — | 0490-tools-2.js |
| open3dTry | 31696 | 7 | — | 0490-tools-2.js |
| needLine | 31703 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 31704 | 36 | — | 0490-tools-2.js |
| openAppCard | 31740 | 9 | — | 0490-tools-2.js |
| ownFormulas | 31759 | 4 | — | 0490-tools-2.js |
| openAreaTool | 31764 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 31772 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 31784 | 8 | — | 0500-lists.js |
| openLists | 31792 | 6 | — | 0500-lists.js |
| recalcWithDigits | 31802 | 38 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 31855 | 2 | — | 0510-result-actions.js |
| copyActs | 31857 | 1 | — | 0510-result-actions.js |
| valueSheet | 31858 | 6 | — | 0510-result-actions.js |
| resultSheet | 31866 | 12 | — | 0510-result-actions.js |
| shownToEngine | 31880 | 7 | — | 0510-result-actions.js |
| keepResult | 31892 | 43 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 32049 | 198 | S, lastSaved | 0520-settings.js |
| settingsChanged | 32247 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 32280 | 10 | — | 0520-settings.js |
| fitBar | 32294 | 8 | — | 0520-settings.js |
| setPrecisionNow | 32305 | 10 | — | 0520-settings.js |
| precisionSheet | 32316 | 14 | — | 0520-settings.js |
| cycle | 32330 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 32356 | 5 | — | 0530-about.js |
| shareApp | 32362 | 6 | — | 0530-about.js |
| sendFeedback | 32370 | 9 | — | 0530-about.js |
| openAbout | 32379 | 51 | — | 0530-about.js |
| loadLicenses | 32431 | 10 | — | 0530-about.js |
| openLicenses | 32441 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| proPrompt | 32474 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 32511 | 5 | — | 0540-pro.js |
| openTerms | 32519 | 1 | — | 0540-pro.js |
| cautionLine | 32525 | 4 | — | 0540-pro.js |
| joinSentences | 32530 | 4 | — | 0540-pro.js |
| PRO_FIXED | 32535 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 32547 | 1 | — | 0540-pro.js |
| PRO_LINE | 32549 | 24 | — | 0540-pro.js |
| PRO_INFO | 32574 | 32 | — | 0540-pro.js |
| proFeatures | 32610 | 7 | — | 0540-pro.js |
| proIco | 32640 | 6 | — | 0540-pro.js |
| freeFeatures | 32647 | 6 | — | 0540-pro.js |
| openPro | 32653 | 7 | — | 0540-pro.js |
| proStrip | 32664 | 18 | — | 0540-pro.js |
| fillPro | 32682 | 78 | — | 0540-pro.js |
| buyPro | 32760 | 4 | — | 0540-pro.js |
| restorePro | 32764 | 5 | — | 0540-pro.js |
| proChanged | 32770 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 32786 | 30 | — | 0550-export.js |
| plainNumber | 32817 | 5 | — | 0550-export.js |
| clearHistImport | 32830 | 4 | histImport | 0550-export.js |
| importHistory | 32834 | 6 | histImport | 0550-export.js |
| fitFormOk | 32854 | 1 | — | 0550-export.js |
| histArith | 32855 | 15 | — | 0550-export.js |
| histValueOk | 32870 | 1 | — | 0550-export.js |
| histDec | 32878 | 1 | — | 0550-export.js |
| histKindCell | 32884 | 1 | — | 0550-export.js |
| histSolFits | 32890 | 7 | — | 0550-export.js |
| histValueFits | 32900 | 13 | — | 0550-export.js |
| histToolFromFile | 32917 | 15 | — | 0550-export.js |
| histKeyExpr | 32933 | 1 | — | 0550-export.js |
| histFromComma | 32935 | 7 | — | 0550-export.js |
| histFromFile | 32946 | 6 | — | 0550-export.js |
| histExprFromFile | 32955 | 4 | — | 0550-export.js |
| histMinute | 32961 | 1 | — | 0550-export.js |
| histFileSame | 32974 | 21 | — | 0550-export.js |
| histAnswerKey | 32998 | 6 | — | 0550-export.js |
| histSameLine | 33004 | 7 | — | 0550-export.js |
| renumberRead | 33015 | 12 | histNo | 0550-export.js |
| histTimeFromFile | 33028 | 6 | — | 0550-export.js |
| parseHistoryFile | 33035 | 66 | — | 0550-export.js |
| histCsvKey | 33108 | 1 | — | 0550-export.js |
| readHistoryFile | 33117 | 66 | histPinned | 0550-export.js |
| historyFileText | 33187 | 1 | — | 0550-export.js |
| exportHistory | 33190 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 33221 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 33226 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 33234 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 33244 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 33250 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 33259 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 33277 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 33307 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 33330 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 33337 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 33372 | 7 | — | 0570-back-pause.js |
| resetKeys | 33383 | 14 | — | 0570-back-pause.js |
| resetSheet | 33397 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 33422 | 12 | — | 0570-back-pause.js |
| undoReady | 33436 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 33440 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 33442 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 33445 | 7 | — | 0570-back-pause.js |
| resetAll | 33452 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 33482 | 5 | — | 0570-back-pause.js |
| putBackDefs | 33488 | 10 | — | 0570-back-pause.js |
| resetUndo | 33498 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 33558 | 7 | — | 0570-back-pause.js |
| backupPartOf | 33567 | 9 | — | 0570-back-pause.js |
| plainObj | 33576 | 1 | — | 0570-back-pause.js |
| nameOk | 33578 | 1 | — | 0570-back-pause.js |
| textOk | 33579 | 1 | — | 0570-back-pause.js |
| defVarOk | 33580 | 1 | — | 0570-back-pause.js |
| defFuncOk | 33581 | 1 | — | 0570-back-pause.js |
| backupValue | 33583 | 38 | — | 0570-back-pause.js |
| backupCheck | 33624 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 33673 | 4 | — | 0570-back-pause.js |
| utf8Size | 33698 | 10 | — | 0570-back-pause.js |
| megabytes | 33708 | 1 | — | 0570-back-pause.js |
| groupedInt | 33709 | 1 | — | 0570-back-pause.js |
| backupOver | 33711 | 35 | — | 0570-back-pause.js |
| backupData | 33747 | 23 | — | 0570-back-pause.js |
| backupExport | 33770 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 33807 | 12 | — | 0570-back-pause.js |
| backupImportPick | 33821 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 33839 | 13 | — | 0570-back-pause.js |
| backupArrived | 33853 | 7 | — | 0570-back-pause.js |
| backupSheet | 33861 | 25 | sheetResolve | 0570-back-pause.js |
| backupApply | 33887 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 33936 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 33937 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 33970 | 3 | — | 0580-boot.js |
| activeSkin | 33973 | 1 | — | 0580-boot.js |
| skinFace | 33975 | 6 | — | 0580-boot.js |
| openSettingAt | 33982 | 8 | — | 0580-boot.js |
| openThemes | 33991 | 5 | — | 0580-boot.js |
| closeSkinTip | 34001 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 34002 | 21 | skinTip | 0580-boot.js |
| tellBars | 34026 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 34036 | 7 | — | 0580-boot.js |
| addKeyHint | 34044 | 4 | — | 0580-boot.js |
| syncKeyHints | 34048 | 6 | — | 0580-boot.js |
| fitKeyHints | 34056 | 13 | — | 0580-boot.js |
| applyTheme | 34070 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 34101 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 34125 | 20 | — | 0580-boot.js |
| chooseLanguage | 34148 | 5 | — | 0580-boot.js |
| langAutoLabel | 34154 | 5 | — | 0580-boot.js |
| langAutoNote | 34159 | 1 | — | 0580-boot.js |
| setLanguage | 34160 | 25 | — | 0580-boot.js |
| boot | 34209 | 28 | — | 0580-boot.js |
| startupMark | 34242 | 8 | — | 0580-boot.js |
| startEngine | 34250 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |

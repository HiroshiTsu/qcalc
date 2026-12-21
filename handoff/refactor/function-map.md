# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,745、ページの関数の一番上の関数 1,564、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22152 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29880 | 734 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28938 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23525 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21896 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4979 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26794 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24942 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15729 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33306 | 202 | settings | 0520-settings.js |
| liquidPaint | 20982 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24162 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8571 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPlot | 12941 | 189 | sliders (1.15.0) | 0190-sliders.js |
| openPhysicsTool | 31584 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19976 | 177 | 3D plot | 0300-3d-plot-2.js |
| build3d | 18310 | 176 | 3D plot | 0290-3d-plot-1.js |
| compute3d | 19069 | 164 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15952 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 20774 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30614 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28540 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25247 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31342 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16516 | 141 | volume (3D graph) | 0260-volume.js |
| applyHistEdit | 10781 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| buildRevolution | 15476 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15231 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13598 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20448 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10929 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1451 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2441 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27024 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1349 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10304 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1458 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1947 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2182 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25420 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7728 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2406 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25548 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28813 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1455 | 45 | 2 | keepLine, releaseKept |
| histSel | 1431 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1460 | 7 | 2 | liveCell, liveCellOff |
| page | 1742 | 7 | 2 | setPage, settingsChanged |
| sugData | 11806 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35373 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1431 | 4 | 2 | closeNews, showNews |
| memory | 1433 | 4 | 2 | memAdd, memOp |
| fromBand | 1461 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 474 | 3 | 2 | ansAgain, ansBack |
| committing | 4956 | 3 | 2 | commit, commitWork |
| stopping | 4956 | 3 | 2 | commit, commitWork |
| skinTip | 35438 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1431 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1460 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1531 | 2 | 2 | autoFold, foldKeys |
| refitT | 630 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 694 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1431 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1459 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4956 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11268 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11806 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11806 | 1 | 2 | keepLine, updateSuggest |
| histImport | 34102 | 1 | 2 | clearHistImport, importHistory |
| S | 662 | 79 | 1 | openSettings |
| NF | 733 | 46 | 1 | applyNumFmt |
| commaMode | 733 | 36 | 1 | applyNumFmt |
| engineReady | 3009 | 11 | 1 | startEngine |
| ansNos | 1366 | 8 | 1 | setAnsNos |
| PRO | 942 | 6 | 1 | proChanged |
| keysFolded | 1991 | 6 | 1 | foldKeys |
| dualKeys | 1947 | 5 | 1 | applyDualKeys |
| histTouching | 1474 | 4 | 1 | histTouchEnd |
| rpnKeys | 1900 | 4 | 1 | buildKeypad |
| digitsSeen | 26239 | 4 | 1 | digitsMark |
| histReveal | 1464 | 3 | 1 | revealHistLine |
| pinch | 1591 | 3 | 1 | bindPinch |
| olderJob | 7728 | 3 | 1 | renderHistory |
| engineName | 33609 | 3 | 1 | startEngine |
| toastTimer | 311 | 2 | 1 | toast |
| ansFromPage | 484 | 2 | 1 | setAnsFromPage |
| liveRes | 1459 | 2 | 1 | showPreview |
| progEl | 2119 | 2 | 1 | progBand |
| previewTimer | 3009 | 2 | 1 | exprChanged |
| busyTimer | 4956 | 2 | 1 | commitWork |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 296 | 1 | — | 0020-helpers.js |
| trf | 299 | 1 | — | 0020-helpers.js |
| debounce | 304 | 1 | — | 0020-helpers.js |
| vibrate | 305 | 1 | — | 0020-helpers.js |
| own | 309 | 1 | — | 0020-helpers.js |
| toast | 314 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 327 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 332 | 4 | — | 0020-helpers.js |
| copyText | 338 | 4 | — | 0020-helpers.js |
| openUrl | 342 | 4 | — | 0020-helpers.js |
| manualLang | 356 | 1 | — | 0020-helpers.js |
| manualUrl | 357 | 1 | — | 0020-helpers.js |
| manualPdf | 358 | 1 | — | 0020-helpers.js |
| loadManual | 359 | 11 | — | 0020-helpers.js |
| openManualWeb | 371 | 4 | — | 0020-helpers.js |
| openManual | 376 | 13 | — | 0020-helpers.js |
| renderManual | 389 | 32 | — | 0020-helpers.js |
| manualGo | 421 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 490 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 608 | 1 | — | 0040-settings.js |
| clampText | 609 | 1 | — | 0040-settings.js |
| textFactor | 610 | 1 | — | 0040-settings.js |
| textScale | 611 | 1 | — | 0040-settings.js |
| histScale | 612 | 1 | — | 0040-settings.js |
| wrapMode | 620 | 1 | — | 0040-settings.js |
| wrapChars | 621 | 1 | — | 0040-settings.js |
| applyWrap | 622 | 5 | — | 0040-settings.js |
| applyTextSize | 631 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 647 | 5 | refitT | 0040-settings.js |
| setTextFactor | 654 | 8 | — | 0040-settings.js |
| saveSettings | 695 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 715 | 4 | — | 0050-number-format.js |
| localeFormat | 722 | 11 | — | 0050-number-format.js |
| groupLike | 740 | 14 | — | 0050-number-format.js |
| applyNumFmt | 755 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 777 | 13 | — | 0050-number-format.js |
| isDigit | 790 | 1 | — | 0050-number-format.js |
| ungroupDots | 796 | 4 | — | 0050-number-format.js |
| toInternal | 800 | 10 | — | 0050-number-format.js |
| toDisplay | 811 | 8 | — | 0050-number-format.js |
| mathSource | 822 | 13 | — | 0050-number-format.js |
| commaMath | 836 | 17 | — | 0050-number-format.js |
| decSign | 854 | 1 | — | 0050-number-format.js |
| digitSpaces | 866 | 20 | — | 0050-number-format.js |
| groupedRun | 889 | 11 | — | 0050-number-format.js |
| formatProblem | 901 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 943 | 8 | — | 0060-pro.js |
| proOffered | 951 | 1 | — | 0060-pro.js |
| hasPro | 952 | 1 | — | 0060-pro.js |
| proGate | 1023 | 6 | — | 0060-pro.js |
| maxPrecision | 1029 | 1 | — | 0060-pro.js |
| try3dLeft | 1039 | 4 | — | 0060-pro.js |
| can3d | 1043 | 1 | — | 0060-pro.js |
| may3d | 1045 | 1 | — | 0060-pro.js |
| open3dOk | 1047 | 6 | — | 0060-pro.js |
| startTry3d | 1053 | 6 | — | 0060-pro.js |
| endTry3d | 1060 | 7 | — | 0060-pro.js |
| showTry3d | 1067 | 1 | — | 0060-pro.js |
| trycadLeft | 1072 | 1 | — | 0060-pro.js |
| trycadMark | 1076 | 1 | — | 0060-pro.js |
| trycadWasOn | 1077 | 1 | — | 0060-pro.js |
| cadOk | 1078 | 12 | — | 0060-pro.js |
| endTrycad | 1090 | 6 | — | 0060-pro.js |
| left3d | 1098 | 6 | — | 0060-pro.js |
| reviewApi | 1128 | 4 | — | 0060-pro.js |
| reviewRec | 1132 | 1 | — | 0060-pro.js |
| installTime | 1140 | 6 | — | 0060-pro.js |
| reviewWhy | 1147 | 17 | — | 0060-pro.js |
| reviewMoment | 1165 | 6 | — | 0060-pro.js |
| askReview | 1171 | 6 | — | 0060-pro.js |
| reviewNote | 1177 | 1 | — | 0060-pro.js |
| noteUse | 1183 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1188 | 8 | — | 0060-pro.js |
| reviewDone | 1197 | 7 | — | 0060-pro.js |
| decimalsOnly | 1211 | 1 | — | 0060-pro.js |
| optsFor | 1212 | 4 | — | 0060-pro.js |
| addNotes | 1219 | 4 | — | 0060-pro.js |
| exactBeside | 1226 | 4 | — | 0060-pro.js |
| plainerForms | 1230 | 16 | — | 0060-pro.js |
| engineOpts | 1246 | 7 | — | 0060-pro.js |
| timeLimit | 1256 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1274 | 14 | — | 0070-history.js |
| histLineCheck | 1314 | 16 | — | 0070-history.js |
| validAnsNo | 1330 | 1 | — | 0070-history.js |
| histNoOf | 1348 | 1 | — | 0070-history.js |
| numberLines | 1351 | 6 | histNo | 0070-history.js |
| ansSkip | 1365 | 1 | — | 0070-history.js |
| setAnsNos | 1374 | 4 | ansNos | 0070-history.js |
| ansOf | 1380 | 13 | — | 0070-history.js |
| ansFollowHistory | 1395 | 12 | — | 0070-history.js |
| ansNowIndex | 1408 | 6 | — | 0070-history.js |
| saveHistoryNow | 1421 | 1 | — | 0070-history.js |
| trimHistory | 1424 | 6 | — | 0070-history.js |
| clip | 1436 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1485 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1491 | 1 | — | 0080-elements-1.js |
| histUser | 1492 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1493 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1519 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1534 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1545 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1567 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1573 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1592 | 1 | — | 0080-elements-1.js |
| pinchApply | 1595 | 9 | — | 0080-elements-1.js |
| freezeLong | 1608 | 9 | — | 0080-elements-1.js |
| thawLong | 1617 | 1 | — | 0080-elements-1.js |
| bindPinch | 1618 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1728 | 1 | — | 0080-elements-1.js |
| makeKey | 1767 | 44 | — | 0080-elements-1.js |
| bindPress | 1814 | 26 | — | 0080-elements-1.js |
| openVarPop | 1843 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1857 | 1 | — | 0080-elements-1.js |
| symPage | 1861 | 22 | — | 0080-elements-1.js |
| symFields | 1884 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1901 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1949 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 1972 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 1973 | 12 | — | 0080-elements-1.js |
| foldKeys | 1992 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2008 | 35 | — | 0080-elements-1.js |
| setPage | 2043 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2056 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2069 | 9 | — | 0080-elements-1.js |
| progOn | 2089 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2090 | 4 | — | 0080-elements-1.js |
| progType | 2095 | 7 | — | 0080-elements-1.js |
| progInt | 2103 | 5 | — | 0080-elements-1.js |
| progParts | 2108 | 11 | — | 0080-elements-1.js |
| progBand | 2120 | 10 | progEl | 0080-elements-1.js |
| progSave | 2130 | 1 | — | 0080-elements-1.js |
| rpnClean | 2146 | 9 | — | 0080-elements-1.js |
| rpnItem | 2156 | 8 | — | 0080-elements-1.js |
| rpnLine | 2165 | 1 | — | 0080-elements-1.js |
| rpnFill | 2167 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2174 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2181 | 1 | — | 0080-elements-1.js |
| rpnSave | 2183 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2184 | 1 | — | 0080-elements-1.js |
| rpnKey | 2188 | 7 | — | 0080-elements-1.js |
| rpnArg | 2198 | 14 | — | 0080-elements-1.js |
| rpnWork | 2215 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2225 | 1 | — | 0080-elements-1.js |
| rpnTake | 2226 | 15 | — | 0080-elements-1.js |
| rpnOp | 2241 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2266 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2277 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2288 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2294 | 7 | — | 0080-elements-1.js |
| rpnShown | 2305 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2318 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2349 | 6 | — | 0080-elements-1.js |
| progRefresh | 2356 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2361 | 37 | progSeq | 0080-elements-1.js |
| offerUndo | 2407 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2412 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2430 | 8 | — | 0080-elements-1.js |
| tgt | 2442 | 1 | — | 0080-elements-1.js |
| targetChanged | 2443 | 1 | — | 0080-elements-1.js |
| boxSelected | 2445 | 1 | — | 0080-elements-1.js |
| insert | 2446 | 32 | — | 0080-elements-1.js |
| naturalKey | 2483 | 17 | — | 0080-elements-1.js |
| naturalMove | 2502 | 11 | — | 0080-elements-1.js |
| mlOn | 2520 | 1 | — | 0080-elements-1.js |
| mlLoad | 2521 | 10 | — | 0080-elements-1.js |
| mlSetup | 2532 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2561 | 1 | — | 0080-elements-1.js |
| mlFromField | 2564 | 12 | — | 0080-elements-1.js |
| mlChanged | 2577 | 12 | — | 0080-elements-1.js |
| mlTidy | 2592 | 5 | — | 0080-elements-1.js |
| mlWords | 2598 | 5 | — | 0080-elements-1.js |
| mlTeX | 2608 | 15 | — | 0080-elements-1.js |
| mlInsert | 2624 | 11 | — | 0080-elements-1.js |
| mlAction | 2636 | 9 | — | 0080-elements-1.js |
| action | 2645 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2735 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2853 | 14 | — | 0080-elements-1.js |
| autosize | 2867 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2889 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2896 | 15 | — | 0080-elements-1.js |
| revealX | 2911 | 15 | — | 0080-elements-1.js |
| focusExpr | 2926 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 2944 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 2976 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2992 | 7 | — | 0090-elements-2.js |
| normalizeField | 2999 | 7 | — | 0090-elements-2.js |
| noteField | 3016 | 9 | — | 0090-elements-2.js |
| stepField | 3025 | 13 | — | 0090-elements-2.js |
| syncTyping | 3040 | 1 | — | 0090-elements-2.js |
| exprChanged | 3041 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3062 | 1 | — | 0090-elements-2.js |
| updateMathView | 3066 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3096 | 8 | — | 0090-elements-2.js |
| mathMarks | 3107 | 9 | — | 0090-elements-2.js |
| naturalSource | 3119 | 8 | — | 0090-elements-2.js |
| revealAt | 3127 | 10 | — | 0090-elements-2.js |
| revealIn | 3138 | 5 | — | 0090-elements-2.js |
| inputNotes | 3173 | 72 | — | 0090-elements-2.js |
| withNotes | 3246 | 10 | — | 0090-elements-2.js |
| previewFor | 3258 | 25 | — | 0090-elements-2.js |
| runPreview | 3283 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3320 | 16 | — | 0090-elements-2.js |
| shownText | 3337 | 6 | — | 0090-elements-2.js |
| displayResult | 3343 | 6 | — | 0090-elements-2.js |
| copyResultText | 3351 | 5 | — | 0090-elements-2.js |
| latexOf | 3359 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3393 | 20 | — | 0090-elements-2.js |
| ungroupText | 3415 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3421 | 4 | — | 0090-elements-2.js |
| resultText | 3425 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3436 | 40 | — | 0090-elements-2.js |
| supText | 3489 | 1 | — | 0090-elements-2.js |
| topApprox | 3491 | 13 | — | 0090-elements-2.js |
| resultLines | 3505 | 7 | — | 0090-elements-2.js |
| hasUnits | 3513 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3518 | 7 | — | 0090-elements-2.js |
| numberNodes | 3528 | 41 | — | 0090-elements-2.js |
| plainInto | 3570 | 13 | — | 0090-elements-2.js |
| groupText | 3589 | 14 | — | 0090-elements-2.js |
| mathWords | 3607 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3671 | 8 | — | 0090-elements-2.js |
| mjLoad | 3685 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3705 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3742 | 7 | — | 0090-elements-2.js |
| showResult | 3749 | 20 | — | 0090-elements-2.js |
| fitLines | 3771 | 27 | — | 0090-elements-2.js |
| mathResult | 3804 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3944 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3945 | 6 | — | 0090-elements-2.js |
| endsOpen | 3952 | 1 | — | 0090-elements-2.js |
| localMessage | 3953 | 13 | — | 0090-elements-2.js |
| sayable | 3974 | 1 | — | 0090-elements-2.js |
| POLE | 3975 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3976 | 1 | — | 0090-elements-2.js |
| typedCall | 3978 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3989 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4002 | 1 | — | 0100-giac-1.js |
| casKind | 4003 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4022 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4034 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4044 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4054 | 10 | — | 0100-giac-1.js |
| casHint | 4066 | 13 | — | 0100-giac-1.js |
| casLoad | 4082 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4086 | 9 | — | 0100-giac-1.js |
| casFailText | 4097 | 1 | — | 0100-giac-1.js |
| casPlain | 4104 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4105 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4110 | 6 | — | 0100-giac-1.js |
| casSame | 4118 | 5 | — | 0100-giac-1.js |
| casNum | 4139 | 6 | — | 0100-giac-1.js |
| casClose | 4147 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4152 | 1 | — | 0100-giac-1.js |
| listOf | 4153 | 1 | — | 0100-giac-1.js |
| casCheck | 4154 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4262 | 5 | — | 0100-giac-1.js |
| casDefinite | 4272 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4324 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4356 | 23 | — | 0100-giac-1.js |
| topSplit | 4380 | 9 | — | 0100-giac-1.js |
| casAngled | 4395 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4401 | 12 | — | 0100-giac-1.js |
| casTry | 4413 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4548 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4567 | 65 | — | 0100-giac-1.js |
| topArgs | 4633 | 10 | — | 0100-giac-1.js |
| engineForm | 4647 | 77 | — | 0100-giac-1.js |
| exactAgain | 4735 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4746 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4783 | 15 | — | 0100-giac-1.js |
| quantityName | 4798 | 1 | — | 0100-giac-1.js |
| dimText | 4800 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4812 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4817 | 25 | — | 0100-giac-1.js |
| showPreview | 4850 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4862 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4863 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4864 | 36 | — | 0100-giac-1.js |
| inchHint | 4903 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4914 | 1 | — | 0100-giac-1.js |
| symbolNote | 4917 | 20 | — | 0100-giac-1.js |
| inchNote | 4937 | 11 | — | 0100-giac-1.js |
| cutMessage | 4949 | 6 | — | 0100-giac-1.js |
| commit | 4967 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4979 | 250 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5244 | 1 | — | 0100-giac-1.js |
| keptStale | 5245 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5247 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5251 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5258 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5302 | 19 | — | 0100-giac-1.js |
| releaseKept | 5323 | 31 | kept | 0100-giac-1.js |
| keptCut | 5359 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5407 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5430 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5440 | 16 | — | 0100-giac-1.js |
| definitionMade | 5456 | 27 | — | 0100-giac-1.js |
| setInput | 5483 | 8 | — | 0100-giac-1.js |
| ansResolved | 5497 | 13 | — | 0110-giac-2.js |
| ansAgain | 5515 | 22 | ansLater | 0110-giac-2.js |
| announce | 5560 | 7 | — | 0110-giac-2.js |
| formBoxes | 5593 | 1 | — | 0110-giac-2.js |
| cfRow | 5595 | 1 | — | 0110-giac-2.js |
| cfCol | 5596 | 1 | — | 0110-giac-2.js |
| cfOp | 5597 | 1 | — | 0110-giac-2.js |
| cfBig | 5598 | 1 | — | 0110-giac-2.js |
| cfT | 5599 | 1 | — | 0110-giac-2.js |
| cfLbl | 5600 | 1 | — | 0110-giac-2.js |
| textWidth | 5700 | 1 | — | 0110-giac-2.js |
| cfTeX | 5702 | 1 | — | 0110-giac-2.js |
| renderTeX | 5703 | 4 | — | 0110-giac-2.js |
| scanBox | 5711 | 11 | — | 0110-giac-2.js |
| boxText | 5723 | 5 | — | 0110-giac-2.js |
| isName | 5728 | 1 | — | 0110-giac-2.js |
| asUnknown | 5731 | 5 | — | 0110-giac-2.js |
| formUnknown | 5739 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5741 | 9 | — | 0110-giac-2.js |
| formVar | 5751 | 5 | — | 0110-giac-2.js |
| formValue | 5756 | 10 | — | 0110-giac-2.js |
| eqNames | 5767 | 4 | — | 0110-giac-2.js |
| countEq | 5771 | 1 | — | 0110-giac-2.js |
| formProblems | 5773 | 36 | — | 0110-giac-2.js |
| formMissing | 5810 | 9 | — | 0110-giac-2.js |
| openForm | 5820 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5941 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6003 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6027 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6077 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6081 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6116 | 7 | — | 0110-giac-2.js |
| showCellPos | 6123 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6128 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6156 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6166 | 1 | — | 0110-giac-2.js |
| buildEquations | 6167 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6201 | 2 | — | 0110-giac-2.js |
| removeEquation | 6203 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6214 | 6 | — | 0110-giac-2.js |
| eqSide | 6221 | 5 | — | 0110-giac-2.js |
| solveExpr | 6226 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6240 | 4 | — | 0110-giac-2.js |
| closeForm | 6244 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6256 | 4 | — | 0110-giac-2.js |
| focusBox | 6263 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6272 | 11 | — | 0110-giac-2.js |
| formEnter | 6286 | 17 | — | 0110-giac-2.js |
| formChanged | 6303 | 63 | — | 0110-giac-2.js |
| revealResult | 6370 | 14 | — | 0110-giac-2.js |
| formInsert | 6385 | 17 | — | 0110-giac-2.js |
| formCalculate | 6402 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6427 | 8 | — | 0110-giac-2.js |
| formRestore | 6435 | 8 | — | 0110-giac-2.js |
| formRemember | 6444 | 19 | — | 0110-giac-2.js |
| keepDraft | 6466 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6471 | 5 | — | 0110-giac-2.js |
| formStep | 6477 | 14 | — | 0110-giac-2.js |
| formClear | 6491 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6502 | 23 | — | 0110-giac-2.js |
| matrixCells | 6526 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6536 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6549 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6566 | 11 | — | 0110-giac-2.js |
| pasteValue | 6579 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6587 | 10 | — | 0110-giac-2.js |
| pastedValues | 6598 | 12 | — | 0110-giac-2.js |
| pasteText | 6612 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6618 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6685 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6694 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6723 | 27 | — | 0110-giac-2.js |
| parseBlock | 6750 | 17 | — | 0110-giac-2.js |
| formPaste | 6767 | 42 | — | 0110-giac-2.js |
| splitTop | 6811 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6822 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6865 | 8 | — | 0110-giac-2.js |
| hasX | 6879 | 1 | — | 0110-giac-2.js |
| hasVar | 6880 | 1 | — | 0110-giac-2.js |
| r6 | 6881 | 1 | — | 0110-giac-2.js |
| eqVars | 6882 | 4 | — | 0110-giac-2.js |
| formGraphable | 6886 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6906 | 11 | — | 0110-giac-2.js |
| around | 6917 | 1 | — | 0110-giac-2.js |
| pairText | 6918 | 1 | — | 0110-giac-2.js |
| formGraph | 6919 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7003 | 11 | — | 0120-giac-3.js |
| plotSystem | 7015 | 15 | — | 0120-giac-3.js |
| matrixRows | 7041 | 15 | — | 0120-giac-3.js |
| graphRoute | 7056 | 32 | — | 0120-giac-3.js |
| graphOf | 7088 | 23 | — | 0120-giac-3.js |
| graphLabel | 7112 | 2 | — | 0120-giac-3.js |
| plottable | 7119 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7128 | 1 | — | 0120-giac-3.js |
| beforeClose | 7130 | 4 | — | 0120-giac-3.js |
| selectBox | 7136 | 17 | — | 0120-giac-3.js |
| firstPart | 7155 | 5 | — | 0120-giac-3.js |
| referenceParts | 7171 | 5 | — | 0120-giac-3.js |
| referenceText | 7176 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7177 | 1 | — | 0120-giac-3.js |
| lineRefs | 7178 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7179 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7201 | 18 | — | 0120-giac-3.js |
| insertText | 7222 | 7 | — | 0120-giac-3.js |
| wrapValue | 7229 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7243 | 7 | — | 0120-giac-3.js |
| roundHowText | 7251 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7257 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7282 | 4 | — | 0120-giac-3.js |
| halfUlp | 7287 | 5 | — | 0120-giac-3.js |
| keptValue | 7299 | 7 | — | 0120-giac-3.js |
| applyUnc | 7308 | 10 | — | 0120-giac-3.js |
| settlePM | 7322 | 1 | — | 0120-giac-3.js |
| settleUnc | 7327 | 21 | — | 0120-giac-3.js |
| pmRight | 7366 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7367 | 1 | — | 0120-giac-3.js |
| lossKind | 7368 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7383 | 1 | — | 0120-giac-3.js |
| lossFound | 7386 | 17 | — | 0120-giac-3.js |
| settleLoss | 7405 | 31 | — | 0120-giac-3.js |
| lossPreview | 7438 | 6 | — | 0120-giac-3.js |
| decParts | 7446 | 6 | — | 0120-giac-3.js |
| sigDigits | 7453 | 1 | — | 0120-giac-3.js |
| roundSig | 7455 | 12 | — | 0120-giac-3.js |
| decAgree | 7468 | 7 | — | 0120-giac-3.js |
| curPrecision | 7476 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7480 | 1 | — | 0120-giac-3.js |
| ansBack | 7496 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7515 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7518 | 1 | — | 0120-giac-3.js |
| bigTried | 7519 | 1 | — | 0120-giac-3.js |
| hpGet | 7520 | 1 | — | 0120-giac-3.js |
| selUnc | 7524 | 5 | — | 0120-giac-3.js |
| lineUsable | 7530 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7532 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7536 | 5 | — | 0120-giac-3.js |
| refApprox | 7542 | 10 | — | 0120-giac-3.js |
| refineRefs | 7556 | 30 | — | 0120-giac-3.js |
| lineAgain | 7591 | 1 | — | 0120-giac-3.js |
| bigExact | 7592 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7634 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7646 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7652 | 4 | — | 0120-giac-3.js |
| insertResult | 7657 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7695 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7704 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7706 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7712 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7713 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7721 | 1 | — | 0120-giac-3.js |
| renderHistory | 7729 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7768 | 4 | — | 0120-giac-3.js |
| drawOlder | 7772 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7787 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7791 | 12 | — | 0120-giac-3.js |
| historyItem | 7804 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7867 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7893 | 16 | — | 0120-giac-3.js |
| oneItems | 7914 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7915 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7916 | 11 | — | 0120-giac-3.js |
| oneLines | 7927 | 14 | — | 0120-giac-3.js |
| edgeFade | 7943 | 6 | — | 0120-giac-3.js |
| fadeSel | 7953 | 1 | — | 0120-giac-3.js |
| fadesIn | 7954 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7967 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7976 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8002 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8053 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8054 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8062 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8096 | 89 | — | 0120-giac-3.js |
| functionOfX | 8188 | 8 | — | 0120-giac-3.js |
| outerParens | 8197 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8216 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8275 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8285 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8295 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8308 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8312 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8324 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8335 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8338 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8358 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8364 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8365 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8372 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8399 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8419 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8529 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8571 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8760 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8825 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8857 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8877 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9989 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10001 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10024 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10027 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10031 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10048 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10049 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10061 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10072 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10134 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10173 | 114 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 10288 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10330 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10337 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10338 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10351 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10352 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10353 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10359 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10385 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10393 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10459 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10501 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10510 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10519 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10528 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10538 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10552 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10568 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10573 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10585 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10586 | 1 | — | 0150-a-line-of-the.js |
| quoted | 10587 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10588 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10589 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10593 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10596 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10607 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10608 | 11 | — | 0150-a-line-of-the.js |
| editRefs | 10623 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10637 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10638 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10640 | 30 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10675 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10691 | 15 | — | 0150-a-line-of-the.js |
| isAnsNow | 10709 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10710 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10721 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10734 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10768 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10781 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10921 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10930 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10947 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10956 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10977 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10983 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11004 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11010 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11020 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11035 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11067 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11072 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11111 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11130 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11174 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11241 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11249 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11269 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11274 | 14 | — | 0160-examples.js |
| runStarter | 11288 | 6 | nextOpts | 0160-examples.js |
| useExample | 11436 | 5 | — | 0160-examples.js |
| openExamples | 11441 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11475 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11510 | 7 | — | 0170-catalogs.js |
| catName | 11554 | 1 | — | 0170-catalogs.js |
| openCatalog | 11673 | 73 | — | 0170-catalogs.js |
| catalogRow | 11746 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11779 | 11 | — | 0170-catalogs.js |
| useItem | 11790 | 5 | — | 0170-catalogs.js |
| unitText | 11832 | 5 | — | 0170-catalogs.js |
| loadSugData | 11837 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11844 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11872 | 16 | — | 0170-catalogs.js |
| lookupUnit | 11888 | 15 | — | 0170-catalogs.js |
| unitsIn | 11905 | 14 | — | 0170-catalogs.js |
| unitNote | 11919 | 1 | — | 0170-catalogs.js |
| conversionChips | 11921 | 13 | — | 0170-catalogs.js |
| nameChips | 11936 | 40 | — | 0170-catalogs.js |
| unitCategory | 11977 | 4 | — | 0170-catalogs.js |
| showSuggest | 11981 | 11 | — | 0170-catalogs.js |
| applySuggest | 11993 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12014 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12054 | 62 | — | 0170-catalogs.js |
| argContext | 12121 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12139 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12174 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12202 | 1 | — | 0180-plot.js |
| topParts | 12204 | 12 | — | 0180-plot.js |
| topEquals | 12217 | 9 | — | 0180-plot.js |
| lineItems | 12229 | 28 | — | 0180-plot.js |
| equal2dKey | 12261 | 1 | — | 0180-plot.js |
| equal2dFor | 12262 | 9 | — | 0180-plot.js |
| plotItems | 12271 | 7 | — | 0180-plot.js |
| itemDefines | 12281 | 1 | — | 0180-plot.js |
| boxKind | 12295 | 1 | — | 0180-plot.js |
| tRange | 12297 | 1 | — | 0180-plot.js |
| sampleCurve | 12299 | 27 | — | 0180-plot.js |
| marchCells | 12328 | 48 | — | 0180-plot.js |
| gridAxis | 12376 | 1 | — | 0180-plot.js |
| computeImplicit | 12378 | 45 | — | 0180-plot.js |
| implicitWindow | 12424 | 8 | — | 0180-plot.js |
| shownExpr | 12435 | 1 | — | 0180-plot.js |
| setItems | 12436 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12476 | 1 | — | 0190-sliders.js |
| sliderLetters | 12478 | 13 | — | 0190-sliders.js |
| withSliders | 12492 | 4 | — | 0190-sliders.js |
| sliderOf | 12499 | 9 | — | 0190-sliders.js |
| sliderSet | 12508 | 5 | — | 0190-sliders.js |
| sliderNum | 12514 | 5 | — | 0190-sliders.js |
| sliderValues | 12519 | 5 | — | 0190-sliders.js |
| sliderShown | 12524 | 1 | — | 0190-sliders.js |
| sliderBox | 12527 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12653 | 22 | — | 0190-sliders.js |
| sliderGif | 12677 | 39 | — | 0190-sliders.js |
| frameWithBand | 12717 | 12 | — | 0190-sliders.js |
| closedCurve | 12731 | 6 | — | 0190-sliders.js |
| selfCrossings | 12743 | 35 | — | 0190-sliders.js |
| crossesItself | 12778 | 38 | — | 0190-sliders.js |
| overlapShare | 12819 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12855 | 1 | — | 0190-sliders.js |
| curveValue | 12856 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12870 | 23 | — | 0190-sliders.js |
| computeCurves | 12893 | 9 | — | 0190-sliders.js |
| curvesBox | 12903 | 8 | — | 0190-sliders.js |
| drawCurves | 12911 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12931 | 10 | — | 0190-sliders.js |
| openPlot | 12941 | 189 | — | 0190-sliders.js |
| openPlotWith | 13138 | 30 | — | 0190-sliders.js |
| askEngine | 13174 | 4 | — | 0190-sliders.js |
| numValue | 13182 | 4 | — | 0190-sliders.js |
| exactText | 13187 | 4 | — | 0190-sliders.js |
| applyPending | 13192 | 35 | — | 0190-sliders.js |
| compute | 13227 | 90 | — | 0190-sliders.js |
| autoView | 13317 | 50 | — | 0190-sliders.js |
| ctlRoom | 13368 | 4 | — | 0190-sliders.js |
| withoutRoom | 13373 | 5 | — | 0190-sliders.js |
| gifRoom | 13379 | 5 | — | 0190-sliders.js |
| niceStep | 13384 | 6 | — | 0190-sliders.js |
| engineNum | 13391 | 3 | — | 0190-sliders.js |
| fmt | 13395 | 7 | — | 0190-sliders.js |
| gridValues | 13404 | 8 | — | 0190-sliders.js |
| viewOk | 13413 | 4 | — | 0190-sliders.js |
| draw | 13417 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13528 | 27 | — | 0190-sliders.js |
| shortValue | 13557 | 10 | — | 0190-sliders.js |
| zoom | 13567 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13598 | 134 | — | 0190-sliders.js |
| showPoint | 13732 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13758 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 13807 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13808 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13813 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13829 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13833 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13834 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13849 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13875 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13882 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13897 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13938 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13942 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13943 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13945 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13954 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13965 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13976 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13987 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14011 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14024 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14045 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14052 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14059 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14078 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14096 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14098 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14111 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14138 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14140 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14145 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14158 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14166 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14168 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14187 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14210 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14216 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14223 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14242 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14268 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14280 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14293 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14300 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14301 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14303 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14304 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14310 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14327 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14354 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14422 | 56 | — | 0230-area.js |
| syncAreaBox | 14479 | 8 | — | 0230-area.js |
| setAreaOpen | 14489 | 11 | — | 0230-area.js |
| revToggled | 14502 | 11 | — | 0230-area.js |
| revFailed | 14521 | 6 | — | 0230-area.js |
| revLit | 14527 | 1 | — | 0230-area.js |
| revTo3d | 14528 | 25 | — | 0230-area.js |
| revHint | 14555 | 5 | — | 0230-area.js |
| revReady | 14562 | 7 | — | 0230-area.js |
| buildShapes | 14573 | 27 | — | 0230-area.js |
| buildShapes2d | 14600 | 1 | — | 0230-area.js |
| drawShape2d | 14603 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14614 | 19 | — | 0230-area.js |
| areaG | 14633 | 1 | — | 0230-area.js |
| areaTyped | 14637 | 1 | — | 0230-area.js |
| areaPairChanged | 14638 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14705 | 16 | — | 0230-area.js |
| findCrossings | 14723 | 32 | — | 0230-area.js |
| niceNumber | 14757 | 14 | — | 0230-area.js |
| short | 14771 | 1 | — | 0230-area.js |
| numberPart | 14773 | 4 | — | 0230-area.js |
| splitRoots | 14778 | 8 | — | 0230-area.js |
| computeArea | 14789 | 10 | — | 0230-area.js |
| areaKey | 14800 | 4 | — | 0230-area.js |
| showAreaMode | 14804 | 7 | — | 0230-area.js |
| setAreaMode | 14811 | 11 | — | 0230-area.js |
| revealArea | 14823 | 9 | — | 0230-area.js |
| computeAreaOnly | 14833 | 72 | — | 0230-area.js |
| numberPartVec | 14905 | 1 | — | 0230-area.js |
| seriesY | 14908 | 11 | — | 0230-area.js |
| drawArea | 14919 | 88 | — | 0230-area.js |
| fmtK | 15008 | 5 | — | 0230-area.js |
| revState | 15014 | 4 | — | 0230-area.js |
| revUndoable | 15018 | 12 | — | 0230-area.js |
| revRestore | 15030 | 7 | — | 0230-area.js |
| revOpen | 15038 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15057 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15058 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15060 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15065 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15075 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15078 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15091 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15125 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15132 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15140 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15160 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15170 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15174 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15229 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15231 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15369 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15396 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15476 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15618 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15650 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15663 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15679 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15680 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15682 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15694 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15707 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15714 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15718 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15729 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15935 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15952 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16118 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16136 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16139 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16163 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16183 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16190 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16215 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16228 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16294 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16408 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16443 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16456 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16485 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16507 | 1 | — | 0260-volume.js |
| shapeTo3d | 16509 | 7 | — | 0260-volume.js |
| buildVolume3d | 16516 | 141 | — | 0260-volume.js |
| volumeAuto | 16659 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16671 | 6 | — | 0260-volume.js |
| drawSphere | 16679 | 25 | — | 0260-volume.js |
| clearVolume | 16705 | 8 | — | 0260-volume.js |
| setVolumeShade | 16715 | 14 | — | 0260-volume.js |
| solidNow | 16737 | 7 | — | 0260-volume.js |
| showSolidValues | 16744 | 17 | — | 0260-volume.js |
| solidRefresh | 16762 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16767 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16774 | 30 | — | 0260-volume.js |
| volumeSetup | 16805 | 10 | — | 0260-volume.js |
| realRegion | 16825 | 9 | — | 0260-volume.js |
| findRealRegion | 16834 | 58 | — | 0260-volume.js |
| signChanges | 16893 | 9 | — | 0260-volume.js |
| polar | 16902 | 1 | — | 0260-volume.js |
| regionExpr | 16905 | 6 | — | 0260-volume.js |
| regionNumeric | 16913 | 10 | — | 0260-volume.js |
| regionDigits | 16924 | 1 | — | 0260-volume.js |
| regionExact | 16930 | 1 | — | 0260-volume.js |
| regionIntegral | 16933 | 9 | — | 0260-volume.js |
| aboutValue | 16943 | 1 | — | 0260-volume.js |
| computeVolume | 16946 | 32 | — | 0260-volume.js |
| encOffer | 16981 | 9 | — | 0260-volume.js |
| computeSurface | 16992 | 64 | — | 0260-volume.js |
| encD | 17079 | 1 | — | 0260-volume.js |
| encGrid | 17081 | 5 | — | 0260-volume.js |
| encParts | 17087 | 22 | — | 0260-volume.js |
| encEdge | 17111 | 14 | — | 0260-volume.js |
| nearSimples | 17126 | 12 | — | 0260-volume.js |
| nearSimple | 17138 | 1 | — | 0260-volume.js |
| shiftSq | 17140 | 1 | — | 0260-volume.js |
| encValues | 17142 | 1 | — | 0260-volume.js |
| encRound | 17144 | 39 | — | 0260-volume.js |
| encRect | 17185 | 33 | — | 0260-volume.js |
| encSum | 17220 | 28 | — | 0260-volume.js |
| encNumeric | 17250 | 6 | — | 0260-volume.js |
| encText | 17257 | 12 | — | 0260-volume.js |
| encExpr | 17271 | 13 | — | 0260-volume.js |
| encIntegral | 17286 | 20 | — | 0260-volume.js |
| encRegion | 17309 | 34 | — | 0260-volume.js |
| computeEnclosed | 17344 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17434 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17435 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17449 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17466 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17468 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17567 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17639 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17656 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17656 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17658 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17665 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17680 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17688 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17694 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17728 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17738 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17749 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17833 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17839 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17857 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17930 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17932 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17941 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17966 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17997 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18063 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18083 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18096 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18107 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18108 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18114 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18164 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18165 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18171 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18195 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18204 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18235 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18242 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18245 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18252 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18270 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18274 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18297 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18304 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18309 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18310 | 176 | — | 0290-3d-plot-1.js |
| zRange3d | 18487 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18500 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18550 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18558 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18574 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18608 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18626 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18627 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18634 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18640 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18652 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18657 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18672 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18691 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18712 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18762 | 10 | — | 0290-3d-plot-1.js |
| labText | 18773 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18776 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18777 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18788 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18803 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18808 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18827 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18842 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18871 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18873 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18875 | 1 | — | 0290-3d-plot-1.js |
| digits | 18877 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18887 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18891 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18898 | 29 | — | 0290-3d-plot-1.js |
| digText | 18928 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18937 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18939 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18941 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18945 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18957 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19037 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19046 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19062 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19069 | 164 | — | 0290-3d-plot-1.js |
| legend3d | 19236 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19263 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19292 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19313 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19325 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19338 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19351 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19411 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19414 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19443 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19521 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19552 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19594 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19640 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19647 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19653 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19662 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19667 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19673 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19674 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19675 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19679 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19680 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19681 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19689 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19741 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19765 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19822 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19852 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19883 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19907 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19914 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19969 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19976 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20187 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20206 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20249 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20252 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20253 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20255 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20259 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20265 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20380 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20428 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20448 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20583 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20596 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20653 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20774 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20939 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20982 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21182 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21203 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21205 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21216 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21235 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21266 | 1 | — | 0310-3d-plot-3.js |
| pp | 21268 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21271 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21278 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21288 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21295 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21333 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21373 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21381 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21388 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21418 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21420 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21427 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21444 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21458 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21533 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21648 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21718 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21747 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21800 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21825 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21884 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21896 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22148 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22152 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22935 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22948 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22969 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23000 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23220 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23221 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23223 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23232 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23233 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23235 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23238 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23239 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23245 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23256 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23257 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23270 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23303 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23315 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23335 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23358 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23382 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23403 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23418 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23438 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23463 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23473 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23496 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23525 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24047 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24053 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24055 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24074 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24132 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24136 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24142 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24150 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24162 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24362 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24365 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24368 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24369 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24370 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24396 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24403 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24415 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24424 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24444 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24467 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24473 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24477 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24496 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24534 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24578 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24612 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24614 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24615 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24621 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24623 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24635 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24648 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24660 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24671 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24690 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24703 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24725 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24732 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24744 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24749 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24794 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24822 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24837 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24874 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24942 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 25151 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25176 | 14 | — | 0380-user-definitions.js |
| noteNames | 25191 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25207 | 26 | — | 0380-user-definitions.js |
| renameDef | 25237 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25246 | 1 | — | 0380-user-definitions.js |
| openDefs | 25247 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25394 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25402 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25421 | 9 | — | 0390-exchange-rates.js |
| openRates | 25430 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25464 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25474 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25475 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25484 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25495 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25505 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25549 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25569 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25580 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25593 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25606 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25607 | 30 | selSeq | 0400-history-search-selection.js |
| selKey | 25642 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25643 | 13 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25657 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25681 | 4 | — | 0400-history-search-selection.js |
| answerNumber | 25685 | 16 | — | 0400-history-search-selection.js |
| valueNumber | 25704 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25712 | 12 | — | 0400-history-search-selection.js |
| selMore | 25724 | 69 | — | 0400-history-search-selection.js |
| numbersTo | 25794 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25799 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25810 | 5 | — | 0400-history-search-selection.js |
| tableAnswer | 25815 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 25831 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 25840 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25865 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25890 | 12 | — | 0410-memory-keys.js |
| showMemory | 25902 | 6 | — | 0410-memory-keys.js |
| memOp | 25914 | 17 | memory | 0410-memory-keys.js |
| memRecall | 25931 | 3 | — | 0410-memory-keys.js |
| memAdd | 25934 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25984 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26001 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26011 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26017 | 5 | — | 0420-what-is-new.js |
| closeNews | 26024 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26025 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26070 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26093 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26094 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26097 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26108 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26110 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26139 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26149 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26154 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26163 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26213 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26215 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26231 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26240 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26249 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26267 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26289 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26307 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26316 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26333 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26336 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26342 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26351 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26361 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26372 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26395 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26416 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26417 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26431 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26437 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26443 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26458 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26562 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26569 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26597 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26603 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26612 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26619 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26628 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26633 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26638 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26639 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26640 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26649 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26654 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26665 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26672 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26696 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26699 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26716 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26747 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26754 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26757 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26760 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26764 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26775 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26794 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27009 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27027 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27029 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27037 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27040 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27049 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27056 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27063 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27091 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27092 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27096 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27108 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27122 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27184 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27217 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27306 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27319 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27352 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27415 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27417 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27453 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27460 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27462 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27463 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27465 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27465 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27466 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27468 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27470 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27471 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27474 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27478 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27478 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27480 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27481 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27482 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27484 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27486 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27499 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27505 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27508 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27509 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27513 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27574 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27584 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27594 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27697 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27772 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27822 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27895 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27935 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27940 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27946 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28004 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28011 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28013 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28033 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28034 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28035 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28037 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28040 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28041 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28087 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28102 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28106 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28112 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28118 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28164 | 1 | — | 0450-conversion.js |
| fuelFrom | 28165 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28168 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28187 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28189 | 5 | — | 0460-statistics-1.js |
| statNum | 28195 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28210 | 5 | — | 0460-statistics-1.js |
| statVal | 28219 | 4 | — | 0460-statistics-1.js |
| statPlain | 28230 | 16 | — | 0460-statistics-1.js |
| statTextTo | 28251 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28263 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28274 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28287 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28294 | 4 | — | 0460-statistics-1.js |
| statMedian | 28304 | 1 | — | 0460-statistics-1.js |
| statSum | 28308 | 5 | — | 0460-statistics-1.js |
| statOne | 28314 | 17 | — | 0460-statistics-1.js |
| allSame | 28334 | 1 | — | 0460-statistics-1.js |
| statLine | 28337 | 17 | — | 0460-statistics-1.js |
| statR2 | 28356 | 10 | — | 0460-statistics-1.js |
| statModels | 28367 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28486 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28496 | 14 | — | 0460-statistics-1.js |
| slipKey | 28538 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28540 | 155 | — | 0460-statistics-1.js |
| importDecode | 28710 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28727 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28748 | 7 | — | 0460-statistics-1.js |
| importParse | 28756 | 33 | — | 0460-statistics-1.js |
| importFailText | 28789 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28800 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28815 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28890 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28914 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28920 | 2 | — | 0460-statistics-1.js |
| noteWord | 28923 | 1 | — | 0460-statistics-1.js |
| noteUses | 28925 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28938 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29589 | 9 | — | 0460-statistics-1.js |
| DISTS | 29599 | 7 | — | 0460-statistics-1.js |
| distCheck | 29608 | 7 | — | 0460-statistics-1.js |
| distPdf | 29616 | 14 | — | 0460-statistics-1.js |
| distMoments | 29651 | 7 | — | 0470-statistics-2.js |
| distRange | 29658 | 8 | — | 0470-statistics-2.js |
| distExpr | 29672 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29689 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29732 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29760 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29776 | 8 | — | 0470-statistics-2.js |
| tickNum | 29784 | 1 | — | 0470-statistics-2.js |
| binStep | 29788 | 10 | — | 0470-statistics-2.js |
| statPoly | 29799 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29820 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29822 | 1 | — | 0470-statistics-2.js |
| statsNow | 29828 | 1 | — | 0470-statistics-2.js |
| statsWith | 29832 | 6 | — | 0470-statistics-2.js |
| statOneDec | 29843 | 20 | — | 0470-statistics-2.js |
| statSqrt | 29866 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 29880 | 734 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30614 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30977 | 1 | — | 0480-tools-1.js |
| toolMatches | 30978 | 6 | — | 0480-tools-1.js |
| toolTexts | 30989 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31002 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31011 | 4 | — | 0480-tools-1.js |
| toolMoment | 31020 | 1 | — | 0480-tools-1.js |
| toolCopy | 31021 | 1 | — | 0480-tools-1.js |
| toolKeep | 31022 | 1 | — | 0480-tools-1.js |
| toolMemo | 31024 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31025 | 1 | — | 0480-tools-1.js |
| itApi | 31026 | 8 | — | 0480-tools-1.js |
| loadCAD | 31035 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31041 | 4 | — | 0480-tools-1.js |
| cadApi | 31045 | 12 | — | 0480-tools-1.js |
| openCAD | 31057 | 4 | — | 0480-tools-1.js |
| pickCad | 31063 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31088 | 8 | — | 0480-tools-1.js |
| cadArrived | 31096 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 31123 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31126 | 4 | — | 0480-tools-1.js |
| arApi | 31132 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31139 | 3 | — | 0480-tools-1.js |
| loadTech | 31145 | 4 | — | 0480-tools-1.js |
| jsonOf | 31149 | 1 | — | 0480-tools-1.js |
| techApi | 31150 | 23 | — | 0480-tools-1.js |
| openTech | 31173 | 3 | — | 0480-tools-1.js |
| addToolLine | 31178 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31191 | 1 | — | 0480-tools-1.js |
| itKindOf | 31196 | 15 | — | 0480-tools-1.js |
| itWork | 31211 | 4 | — | 0480-tools-1.js |
| itPreview | 31216 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 31225 | 8 | — | 0480-tools-1.js |
| updateItBand | 31236 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31252 | 3 | — | 0480-tools-1.js |
| useTool | 31255 | 11 | — | 0480-tools-1.js |
| toolRow | 31266 | 5 | — | 0480-tools-1.js |
| openTools | 31271 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31314 | 2 | — | 0480-tools-1.js |
| PV | 31317 | 23 | — | 0480-tools-1.js |
| PHYS | 31342 | 144 | — | 0480-tools-1.js |
| sigDigits | 31487 | 8 | — | 0480-tools-1.js |
| sigRound | 31497 | 13 | — | 0480-tools-1.js |
| unitShow | 31511 | 1 | — | 0480-tools-1.js |
| supNum | 31512 | 1 | — | 0480-tools-1.js |
| unitDim | 31515 | 8 | — | 0480-tools-1.js |
| physValue | 31525 | 11 | — | 0480-tools-1.js |
| physParse | 31537 | 6 | — | 0480-tools-1.js |
| physSolve | 31544 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31584 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31781 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31782 | 1 | — | 0480-tools-1.js |
| prRng | 31785 | 5 | — | 0480-tools-1.js |
| prGcd | 31790 | 1 | — | 0480-tools-1.js |
| prQ | 31791 | 1 | — | 0480-tools-1.js |
| prQtext | 31792 | 1 | — | 0480-tools-1.js |
| prPoly | 31795 | 9 | — | 0480-tools-1.js |
| prMake | 31805 | 75 | — | 0480-tools-1.js |
| prSteps | 31881 | 1 | — | 0480-tools-1.js |
| prAsk | 31882 | 6 | — | 0480-tools-1.js |
| prAnswer | 31889 | 8 | — | 0480-tools-1.js |
| prParts | 31898 | 7 | — | 0480-tools-1.js |
| prJudge | 31906 | 23 | — | 0480-tools-1.js |
| prHint | 31930 | 11 | — | 0480-tools-1.js |
| prRedo | 31941 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31942 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31943 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31947 | 2 | — | 0480-tools-1.js |
| prIsIT | 31949 | 1 | — | 0480-tools-1.js |
| prSub | 31950 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31951 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31952 | 76 | — | 0480-tools-1.js |
| prAskIT | 32028 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32054 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32066 | 18 | — | 0480-tools-1.js |
| prHintIT | 32085 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32113 | 32 | — | 0480-tools-1.js |
| itGoName | 32261 | 6 | — | 0490-tools-2.js |
| itGo | 32267 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32272 | 23 | — | 0490-tools-2.js |
| openITIndex | 32295 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32309 | 13 | — | 0490-tools-2.js |
| prPrint | 32322 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32332 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32442 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32526 | 1 | — | 0490-tools-2.js |
| cardOf | 32535 | 1 | — | 0490-tools-2.js |
| levelName | 32536 | 1 | — | 0490-tools-2.js |
| openLearn | 32537 | 30 | — | 0490-tools-2.js |
| cardGraph | 32568 | 34 | — | 0490-tools-2.js |
| cardExample | 32605 | 18 | — | 0490-tools-2.js |
| cardSection | 32623 | 1 | — | 0490-tools-2.js |
| symLearned | 32640 | 1 | — | 0490-tools-2.js |
| symDictInto | 32641 | 26 | — | 0490-tools-2.js |
| symExample | 32669 | 5 | — | 0490-tools-2.js |
| symSlider | 32675 | 25 | — | 0490-tools-2.js |
| openSymCard | 32701 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32728 | 33 | — | 0490-tools-2.js |
| openCard | 32762 | 34 | — | 0490-tools-2.js |
| autoArgs | 32797 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32807 | 27 | — | 0490-tools-2.js |
| keyWhere | 32838 | 8 | — | 0490-tools-2.js |
| howShown | 32846 | 1 | — | 0490-tools-2.js |
| howGo | 32847 | 1 | — | 0490-tools-2.js |
| howRow | 32848 | 9 | — | 0490-tools-2.js |
| cardForLine | 32858 | 24 | — | 0490-tools-2.js |
| cardKeys | 32883 | 1 | — | 0490-tools-2.js |
| cardHow | 32888 | 7 | — | 0490-tools-2.js |
| lsE | 32896 | 1 | — | 0490-tools-2.js |
| lsS | 32897 | 1 | — | 0490-tools-2.js |
| lessonFill | 32908 | 10 | — | 0490-tools-2.js |
| prHow | 32919 | 1 | — | 0490-tools-2.js |
| unitSheet | 32922 | 10 | — | 0490-tools-2.js |
| newestLine | 32935 | 1 | — | 0490-tools-2.js |
| openToolId | 32936 | 1 | — | 0490-tools-2.js |
| open3dTry | 32937 | 7 | — | 0490-tools-2.js |
| needLine | 32944 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32945 | 36 | — | 0490-tools-2.js |
| openAppCard | 32981 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33000 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33005 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33013 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33025 | 8 | — | 0500-lists.js |
| openLists | 33033 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33043 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33102 | 2 | — | 0510-result-actions.js |
| copyActs | 33104 | 1 | — | 0510-result-actions.js |
| valueSheet | 33105 | 6 | — | 0510-result-actions.js |
| resultSheet | 33113 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33127 | 7 | — | 0510-result-actions.js |
| keepResult | 33139 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33306 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33508 | 33 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33543 | 10 | — | 0520-settings.js |
| fitBar | 33557 | 8 | — | 0520-settings.js |
| setPrecisionNow | 33568 | 10 | — | 0520-settings.js |
| precisionSheet | 33579 | 14 | — | 0520-settings.js |
| cycle | 33593 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33619 | 5 | — | 0530-about.js |
| shareApp | 33625 | 6 | — | 0530-about.js |
| sendFeedback | 33633 | 9 | — | 0530-about.js |
| openAbout | 33642 | 51 | — | 0530-about.js |
| loadLicenses | 33694 | 10 | — | 0530-about.js |
| openLicenses | 33704 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33734 | 1 | — | 0540-pro.js |
| proPrompt | 33740 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33777 | 5 | — | 0540-pro.js |
| openTerms | 33785 | 1 | — | 0540-pro.js |
| cautionLine | 33791 | 4 | — | 0540-pro.js |
| joinSentences | 33796 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33801 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33813 | 1 | — | 0540-pro.js |
| PRO_LINE | 33815 | 24 | — | 0540-pro.js |
| PRO_INFO | 33840 | 32 | — | 0540-pro.js |
| proFeatures | 33876 | 7 | — | 0540-pro.js |
| proIco | 33906 | 6 | — | 0540-pro.js |
| freeFeatures | 33913 | 6 | — | 0540-pro.js |
| openPro | 33919 | 7 | — | 0540-pro.js |
| proStrip | 33930 | 18 | — | 0540-pro.js |
| fillPro | 33948 | 78 | — | 0540-pro.js |
| buyPro | 34026 | 4 | — | 0540-pro.js |
| restorePro | 34030 | 5 | — | 0540-pro.js |
| proChanged | 34036 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34052 | 30 | — | 0550-export.js |
| plainNumber | 34087 | 10 | — | 0550-export.js |
| clearHistImport | 34105 | 4 | histImport | 0550-export.js |
| importHistory | 34109 | 6 | histImport | 0550-export.js |
| csvContext | 34130 | 6 | — | 0550-export.js |
| readContext | 34136 | 13 | — | 0550-export.js |
| mapSnapshot | 34149 | 1 | — | 0550-export.js |
| fitFormOk | 34154 | 1 | — | 0550-export.js |
| histArith | 34160 | 28 | — | 0550-export.js |
| histValueOk | 34188 | 1 | — | 0550-export.js |
| histDec | 34196 | 1 | — | 0550-export.js |
| histKindCell | 34204 | 1 | — | 0550-export.js |
| histValueCell | 34211 | 1 | — | 0550-export.js |
| histSolFits | 34214 | 9 | — | 0550-export.js |
| histValueFits | 34226 | 21 | — | 0550-export.js |
| histToolFromFile | 34251 | 15 | — | 0550-export.js |
| histKeyExpr | 34267 | 1 | — | 0550-export.js |
| histFromComma | 34269 | 7 | — | 0550-export.js |
| histFromFile | 34280 | 6 | — | 0550-export.js |
| histExprFromFile | 34289 | 4 | — | 0550-export.js |
| histMinute | 34295 | 1 | — | 0550-export.js |
| histFileSame | 34308 | 24 | — | 0550-export.js |
| histAnswerKey | 34335 | 6 | — | 0550-export.js |
| histSameLine | 34341 | 13 | — | 0550-export.js |
| histMergeOk | 34357 | 1 | — | 0550-export.js |
| renumberRead | 34362 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34377 | 6 | — | 0550-export.js |
| parseHistoryFile | 34384 | 91 | — | 0550-export.js |
| histLoss | 34488 | 1 | — | 0550-export.js |
| histCsvKey | 34489 | 1 | — | 0550-export.js |
| readHistoryFile | 34498 | 85 | histPinned | 0550-export.js |
| historyFileText | 34587 | 1 | — | 0550-export.js |
| exportHistory | 34590 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34621 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34626 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34634 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34644 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34650 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34659 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34677 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34707 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34730 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34737 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34772 | 7 | — | 0570-back-pause.js |
| resetKeys | 34783 | 20 | — | 0570-back-pause.js |
| resetSheet | 34803 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34828 | 12 | — | 0570-back-pause.js |
| undoReady | 34842 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34846 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34848 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34851 | 7 | — | 0570-back-pause.js |
| resetAll | 34858 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34888 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34894 | 10 | — | 0570-back-pause.js |
| resetUndo | 34904 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34964 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34973 | 9 | — | 0570-back-pause.js |
| plainObj | 34982 | 1 | — | 0570-back-pause.js |
| nameOk | 34984 | 1 | — | 0570-back-pause.js |
| textOk | 34985 | 1 | — | 0570-back-pause.js |
| defVarOk | 34986 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34987 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34990 | 2 | — | 0570-back-pause.js |
| backupValue | 34993 | 51 | — | 0570-back-pause.js |
| backupCheck | 35047 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35096 | 4 | — | 0570-back-pause.js |
| utf8Size | 35121 | 10 | — | 0570-back-pause.js |
| megabytes | 35131 | 1 | — | 0570-back-pause.js |
| groupedInt | 35132 | 1 | — | 0570-back-pause.js |
| backupOver | 35134 | 35 | — | 0570-back-pause.js |
| backupData | 35170 | 23 | — | 0570-back-pause.js |
| backupExport | 35193 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35230 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35244 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35262 | 13 | — | 0570-back-pause.js |
| backupArrived | 35276 | 7 | — | 0570-back-pause.js |
| backupSheet | 35284 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35314 | 12 | — | 0570-back-pause.js |
| backupApply | 35326 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35374 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35375 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35408 | 3 | — | 0580-boot.js |
| activeSkin | 35411 | 1 | — | 0580-boot.js |
| skinFace | 35413 | 6 | — | 0580-boot.js |
| openSettingAt | 35420 | 8 | — | 0580-boot.js |
| openThemes | 35429 | 5 | — | 0580-boot.js |
| closeSkinTip | 35439 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35440 | 21 | skinTip | 0580-boot.js |
| tellBars | 35464 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35474 | 7 | — | 0580-boot.js |
| addKeyHint | 35482 | 4 | — | 0580-boot.js |
| syncKeyHints | 35486 | 6 | — | 0580-boot.js |
| fitKeyHints | 35494 | 13 | — | 0580-boot.js |
| applyTheme | 35508 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35539 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35563 | 20 | — | 0580-boot.js |
| chooseLanguage | 35586 | 5 | — | 0580-boot.js |
| langAutoLabel | 35592 | 5 | — | 0580-boot.js |
| langAutoNote | 35597 | 1 | — | 0580-boot.js |
| setLanguage | 35598 | 25 | — | 0580-boot.js |
| boot | 35647 | 28 | — | 0580-boot.js |
| startupMark | 35680 | 8 | — | 0580-boot.js |
| startEngine | 35688 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |

# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,694、ページの関数の一番上の関数 1,563、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22111 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29829 | 734 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28890 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23484 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21855 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4940 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26750 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24901 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15688 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33255 | 202 | settings | 0520-settings.js |
| liquidPaint | 20941 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24121 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8532 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPlot | 12901 | 189 | sliders (1.15.0) | 0190-sliders.js |
| openPhysicsTool | 31533 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19935 | 177 | 3D plot | 0300-3d-plot-2.js |
| build3d | 18269 | 176 | 3D plot | 0290-3d-plot-1.js |
| compute3d | 19028 | 164 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15911 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 20733 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30563 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28496 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25206 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31291 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16475 | 141 | volume (3D graph) | 0260-volume.js |
| applyHistEdit | 10742 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| buildRevolution | 15435 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15190 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13558 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20407 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10890 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1414 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2404 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26980 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1312 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10265 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1421 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1910 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2145 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25379 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7689 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2369 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25507 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28769 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1418 | 45 | 2 | keepLine, releaseKept |
| histSel | 1394 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1423 | 7 | 2 | liveCell, liveCellOff |
| page | 1705 | 7 | 2 | setPage, settingsChanged |
| sugData | 11767 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35322 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1394 | 4 | 2 | closeNews, showNews |
| memory | 1396 | 4 | 2 | memAdd, memOp |
| fromBand | 1424 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4917 | 3 | 2 | commit, commitWork |
| stopping | 4917 | 3 | 2 | commit, commitWork |
| skinTip | 35387 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1394 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1423 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1494 | 2 | 2 | autoFold, foldKeys |
| refitT | 596 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 660 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1394 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1422 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4917 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11229 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11767 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11767 | 1 | 2 | keepLine, updateSuggest |
| histImport | 34051 | 1 | 2 | clearHistImport, importHistory |
| S | 628 | 79 | 1 | openSettings |
| NF | 699 | 46 | 1 | applyNumFmt |
| commaMode | 699 | 36 | 1 | applyNumFmt |
| engineReady | 2972 | 11 | 1 | startEngine |
| ansNos | 1329 | 8 | 1 | setAnsNos |
| PRO | 905 | 6 | 1 | proChanged |
| keysFolded | 1954 | 6 | 1 | foldKeys |
| dualKeys | 1910 | 5 | 1 | applyDualKeys |
| histTouching | 1437 | 4 | 1 | histTouchEnd |
| rpnKeys | 1863 | 4 | 1 | buildKeypad |
| digitsSeen | 26195 | 4 | 1 | digitsMark |
| histReveal | 1427 | 3 | 1 | revealHistLine |
| pinch | 1554 | 3 | 1 | bindPinch |
| olderJob | 7689 | 3 | 1 | renderHistory |
| engineName | 33558 | 3 | 1 | startEngine |
| toastTimer | 289 | 2 | 1 | toast |
| ansFromPage | 458 | 2 | 1 | setAnsFromPage |
| liveRes | 1422 | 2 | 1 | showPreview |
| progEl | 2082 | 2 | 1 | progBand |
| previewTimer | 2972 | 2 | 1 | exprChanged |
| busyTimer | 4917 | 2 | 1 | commitWork |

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
| textMax | 574 | 1 | — | 0040-settings.js |
| clampText | 575 | 1 | — | 0040-settings.js |
| textFactor | 576 | 1 | — | 0040-settings.js |
| textScale | 577 | 1 | — | 0040-settings.js |
| histScale | 578 | 1 | — | 0040-settings.js |
| wrapMode | 586 | 1 | — | 0040-settings.js |
| wrapChars | 587 | 1 | — | 0040-settings.js |
| applyWrap | 588 | 5 | — | 0040-settings.js |
| applyTextSize | 597 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 613 | 5 | refitT | 0040-settings.js |
| setTextFactor | 620 | 8 | — | 0040-settings.js |
| saveSettings | 661 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 681 | 4 | — | 0050-number-format.js |
| localeFormat | 688 | 11 | — | 0050-number-format.js |
| groupLike | 706 | 14 | — | 0050-number-format.js |
| applyNumFmt | 721 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 740 | 13 | — | 0050-number-format.js |
| isDigit | 753 | 1 | — | 0050-number-format.js |
| ungroupDots | 759 | 4 | — | 0050-number-format.js |
| toInternal | 763 | 10 | — | 0050-number-format.js |
| toDisplay | 774 | 8 | — | 0050-number-format.js |
| mathSource | 785 | 13 | — | 0050-number-format.js |
| commaMath | 799 | 17 | — | 0050-number-format.js |
| decSign | 817 | 1 | — | 0050-number-format.js |
| digitSpaces | 829 | 20 | — | 0050-number-format.js |
| groupedRun | 852 | 11 | — | 0050-number-format.js |
| formatProblem | 864 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 906 | 8 | — | 0060-pro.js |
| proOffered | 914 | 1 | — | 0060-pro.js |
| hasPro | 915 | 1 | — | 0060-pro.js |
| proGate | 986 | 6 | — | 0060-pro.js |
| maxPrecision | 992 | 1 | — | 0060-pro.js |
| try3dLeft | 1002 | 4 | — | 0060-pro.js |
| can3d | 1006 | 1 | — | 0060-pro.js |
| may3d | 1008 | 1 | — | 0060-pro.js |
| open3dOk | 1010 | 6 | — | 0060-pro.js |
| startTry3d | 1016 | 6 | — | 0060-pro.js |
| endTry3d | 1023 | 7 | — | 0060-pro.js |
| showTry3d | 1030 | 1 | — | 0060-pro.js |
| trycadLeft | 1035 | 1 | — | 0060-pro.js |
| trycadMark | 1039 | 1 | — | 0060-pro.js |
| trycadWasOn | 1040 | 1 | — | 0060-pro.js |
| cadOk | 1041 | 12 | — | 0060-pro.js |
| endTrycad | 1053 | 6 | — | 0060-pro.js |
| left3d | 1061 | 6 | — | 0060-pro.js |
| reviewApi | 1091 | 4 | — | 0060-pro.js |
| reviewRec | 1095 | 1 | — | 0060-pro.js |
| installTime | 1103 | 6 | — | 0060-pro.js |
| reviewWhy | 1110 | 17 | — | 0060-pro.js |
| reviewMoment | 1128 | 6 | — | 0060-pro.js |
| askReview | 1134 | 6 | — | 0060-pro.js |
| reviewNote | 1140 | 1 | — | 0060-pro.js |
| noteUse | 1146 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1151 | 8 | — | 0060-pro.js |
| reviewDone | 1160 | 7 | — | 0060-pro.js |
| decimalsOnly | 1174 | 1 | — | 0060-pro.js |
| optsFor | 1175 | 4 | — | 0060-pro.js |
| addNotes | 1182 | 4 | — | 0060-pro.js |
| exactBeside | 1189 | 4 | — | 0060-pro.js |
| plainerForms | 1193 | 16 | — | 0060-pro.js |
| engineOpts | 1209 | 7 | — | 0060-pro.js |
| timeLimit | 1219 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1237 | 14 | — | 0070-history.js |
| histLineCheck | 1277 | 16 | — | 0070-history.js |
| validAnsNo | 1293 | 1 | — | 0070-history.js |
| histNoOf | 1311 | 1 | — | 0070-history.js |
| numberLines | 1314 | 6 | histNo | 0070-history.js |
| ansSkip | 1328 | 1 | — | 0070-history.js |
| setAnsNos | 1337 | 4 | ansNos | 0070-history.js |
| ansOf | 1343 | 13 | — | 0070-history.js |
| ansFollowHistory | 1358 | 12 | — | 0070-history.js |
| ansNowIndex | 1371 | 6 | — | 0070-history.js |
| saveHistoryNow | 1384 | 1 | — | 0070-history.js |
| trimHistory | 1387 | 6 | — | 0070-history.js |
| clip | 1399 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1448 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1454 | 1 | — | 0080-elements-1.js |
| histUser | 1455 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1456 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1482 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1497 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1508 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1530 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1536 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1555 | 1 | — | 0080-elements-1.js |
| pinchApply | 1558 | 9 | — | 0080-elements-1.js |
| freezeLong | 1571 | 9 | — | 0080-elements-1.js |
| thawLong | 1580 | 1 | — | 0080-elements-1.js |
| bindPinch | 1581 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1691 | 1 | — | 0080-elements-1.js |
| makeKey | 1730 | 44 | — | 0080-elements-1.js |
| bindPress | 1777 | 26 | — | 0080-elements-1.js |
| openVarPop | 1806 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1820 | 1 | — | 0080-elements-1.js |
| symPage | 1824 | 22 | — | 0080-elements-1.js |
| symFields | 1847 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1864 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1912 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 1935 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 1936 | 12 | — | 0080-elements-1.js |
| foldKeys | 1955 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 1971 | 35 | — | 0080-elements-1.js |
| setPage | 2006 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2019 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2032 | 9 | — | 0080-elements-1.js |
| progOn | 2052 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2053 | 4 | — | 0080-elements-1.js |
| progType | 2058 | 7 | — | 0080-elements-1.js |
| progInt | 2066 | 5 | — | 0080-elements-1.js |
| progParts | 2071 | 11 | — | 0080-elements-1.js |
| progBand | 2083 | 10 | progEl | 0080-elements-1.js |
| progSave | 2093 | 1 | — | 0080-elements-1.js |
| rpnClean | 2109 | 9 | — | 0080-elements-1.js |
| rpnItem | 2119 | 8 | — | 0080-elements-1.js |
| rpnLine | 2128 | 1 | — | 0080-elements-1.js |
| rpnFill | 2130 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2137 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2144 | 1 | — | 0080-elements-1.js |
| rpnSave | 2146 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2147 | 1 | — | 0080-elements-1.js |
| rpnKey | 2151 | 7 | — | 0080-elements-1.js |
| rpnArg | 2161 | 14 | — | 0080-elements-1.js |
| rpnWork | 2178 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2188 | 1 | — | 0080-elements-1.js |
| rpnTake | 2189 | 15 | — | 0080-elements-1.js |
| rpnOp | 2204 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2229 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2240 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2251 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2257 | 7 | — | 0080-elements-1.js |
| rpnShown | 2268 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2281 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2312 | 6 | — | 0080-elements-1.js |
| progRefresh | 2319 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2324 | 37 | progSeq | 0080-elements-1.js |
| offerUndo | 2370 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2375 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2393 | 8 | — | 0080-elements-1.js |
| tgt | 2405 | 1 | — | 0080-elements-1.js |
| targetChanged | 2406 | 1 | — | 0080-elements-1.js |
| boxSelected | 2408 | 1 | — | 0080-elements-1.js |
| insert | 2409 | 32 | — | 0080-elements-1.js |
| naturalKey | 2446 | 17 | — | 0080-elements-1.js |
| naturalMove | 2465 | 11 | — | 0080-elements-1.js |
| mlOn | 2483 | 1 | — | 0080-elements-1.js |
| mlLoad | 2484 | 10 | — | 0080-elements-1.js |
| mlSetup | 2495 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2524 | 1 | — | 0080-elements-1.js |
| mlFromField | 2527 | 12 | — | 0080-elements-1.js |
| mlChanged | 2540 | 12 | — | 0080-elements-1.js |
| mlTidy | 2555 | 5 | — | 0080-elements-1.js |
| mlWords | 2561 | 5 | — | 0080-elements-1.js |
| mlTeX | 2571 | 15 | — | 0080-elements-1.js |
| mlInsert | 2587 | 11 | — | 0080-elements-1.js |
| mlAction | 2599 | 9 | — | 0080-elements-1.js |
| action | 2608 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2698 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2816 | 14 | — | 0080-elements-1.js |
| autosize | 2830 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2852 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2859 | 15 | — | 0080-elements-1.js |
| revealX | 2874 | 15 | — | 0080-elements-1.js |
| focusExpr | 2889 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 2907 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 2939 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2955 | 7 | — | 0090-elements-2.js |
| normalizeField | 2962 | 7 | — | 0090-elements-2.js |
| noteField | 2979 | 9 | — | 0090-elements-2.js |
| stepField | 2988 | 13 | — | 0090-elements-2.js |
| syncTyping | 3003 | 1 | — | 0090-elements-2.js |
| exprChanged | 3004 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3025 | 1 | — | 0090-elements-2.js |
| updateMathView | 3029 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3059 | 8 | — | 0090-elements-2.js |
| mathMarks | 3070 | 9 | — | 0090-elements-2.js |
| naturalSource | 3082 | 8 | — | 0090-elements-2.js |
| revealAt | 3090 | 10 | — | 0090-elements-2.js |
| revealIn | 3101 | 5 | — | 0090-elements-2.js |
| inputNotes | 3135 | 72 | — | 0090-elements-2.js |
| withNotes | 3208 | 10 | — | 0090-elements-2.js |
| previewFor | 3220 | 25 | — | 0090-elements-2.js |
| runPreview | 3245 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3282 | 16 | — | 0090-elements-2.js |
| shownText | 3299 | 6 | — | 0090-elements-2.js |
| displayResult | 3305 | 6 | — | 0090-elements-2.js |
| copyResultText | 3313 | 5 | — | 0090-elements-2.js |
| latexOf | 3321 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3355 | 20 | — | 0090-elements-2.js |
| ungroupText | 3377 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3383 | 4 | — | 0090-elements-2.js |
| resultText | 3387 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3398 | 40 | — | 0090-elements-2.js |
| supText | 3451 | 1 | — | 0090-elements-2.js |
| topApprox | 3453 | 13 | — | 0090-elements-2.js |
| resultLines | 3467 | 7 | — | 0090-elements-2.js |
| hasUnits | 3475 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3480 | 7 | — | 0090-elements-2.js |
| numberNodes | 3490 | 41 | — | 0090-elements-2.js |
| plainInto | 3532 | 13 | — | 0090-elements-2.js |
| groupText | 3551 | 14 | — | 0090-elements-2.js |
| mathWords | 3569 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3633 | 8 | — | 0090-elements-2.js |
| mjLoad | 3647 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3667 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3704 | 7 | — | 0090-elements-2.js |
| showResult | 3711 | 20 | — | 0090-elements-2.js |
| fitLines | 3733 | 27 | — | 0090-elements-2.js |
| mathResult | 3766 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3906 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3907 | 6 | — | 0090-elements-2.js |
| endsOpen | 3914 | 1 | — | 0090-elements-2.js |
| localMessage | 3915 | 13 | — | 0090-elements-2.js |
| sayable | 3936 | 1 | — | 0090-elements-2.js |
| POLE | 3937 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3938 | 1 | — | 0090-elements-2.js |
| typedCall | 3940 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3951 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3964 | 1 | — | 0100-giac-1.js |
| casKind | 3965 | 15 | — | 0100-giac-1.js |
| casRuleForm | 3984 | 11 | — | 0100-giac-1.js |
| casUnsolved | 3996 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4006 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4016 | 10 | — | 0100-giac-1.js |
| casHint | 4028 | 13 | — | 0100-giac-1.js |
| casLoad | 4044 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4048 | 9 | — | 0100-giac-1.js |
| casFailText | 4059 | 1 | — | 0100-giac-1.js |
| casPlain | 4066 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4067 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4072 | 6 | — | 0100-giac-1.js |
| casSame | 4079 | 5 | — | 0100-giac-1.js |
| casNum | 4100 | 6 | — | 0100-giac-1.js |
| casClose | 4108 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4113 | 1 | — | 0100-giac-1.js |
| listOf | 4114 | 1 | — | 0100-giac-1.js |
| casCheck | 4115 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4223 | 5 | — | 0100-giac-1.js |
| casDefinite | 4233 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4285 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4317 | 23 | — | 0100-giac-1.js |
| topSplit | 4341 | 9 | — | 0100-giac-1.js |
| casAngled | 4356 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4362 | 12 | — | 0100-giac-1.js |
| casTry | 4374 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4509 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4528 | 65 | — | 0100-giac-1.js |
| topArgs | 4594 | 10 | — | 0100-giac-1.js |
| engineForm | 4608 | 77 | — | 0100-giac-1.js |
| exactAgain | 4696 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4707 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4744 | 15 | — | 0100-giac-1.js |
| quantityName | 4759 | 1 | — | 0100-giac-1.js |
| dimText | 4761 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4773 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4778 | 25 | — | 0100-giac-1.js |
| showPreview | 4811 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4823 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4824 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4825 | 36 | — | 0100-giac-1.js |
| inchHint | 4864 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4875 | 1 | — | 0100-giac-1.js |
| symbolNote | 4878 | 20 | — | 0100-giac-1.js |
| inchNote | 4898 | 11 | — | 0100-giac-1.js |
| cutMessage | 4910 | 6 | — | 0100-giac-1.js |
| commit | 4928 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4940 | 250 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5205 | 1 | — | 0100-giac-1.js |
| keptStale | 5206 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5208 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5212 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5219 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5263 | 19 | — | 0100-giac-1.js |
| releaseKept | 5284 | 31 | kept | 0100-giac-1.js |
| keptCut | 5320 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5368 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5391 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5401 | 16 | — | 0100-giac-1.js |
| definitionMade | 5417 | 27 | — | 0100-giac-1.js |
| setInput | 5444 | 8 | — | 0100-giac-1.js |
| ansResolved | 5458 | 13 | — | 0110-giac-2.js |
| ansAgain | 5476 | 22 | ansLater | 0110-giac-2.js |
| announce | 5521 | 7 | — | 0110-giac-2.js |
| formBoxes | 5554 | 1 | — | 0110-giac-2.js |
| cfRow | 5556 | 1 | — | 0110-giac-2.js |
| cfCol | 5557 | 1 | — | 0110-giac-2.js |
| cfOp | 5558 | 1 | — | 0110-giac-2.js |
| cfBig | 5559 | 1 | — | 0110-giac-2.js |
| cfT | 5560 | 1 | — | 0110-giac-2.js |
| cfLbl | 5561 | 1 | — | 0110-giac-2.js |
| textWidth | 5661 | 1 | — | 0110-giac-2.js |
| cfTeX | 5663 | 1 | — | 0110-giac-2.js |
| renderTeX | 5664 | 4 | — | 0110-giac-2.js |
| scanBox | 5672 | 11 | — | 0110-giac-2.js |
| boxText | 5684 | 5 | — | 0110-giac-2.js |
| isName | 5689 | 1 | — | 0110-giac-2.js |
| asUnknown | 5692 | 5 | — | 0110-giac-2.js |
| formUnknown | 5700 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5702 | 9 | — | 0110-giac-2.js |
| formVar | 5712 | 5 | — | 0110-giac-2.js |
| formValue | 5717 | 10 | — | 0110-giac-2.js |
| eqNames | 5728 | 4 | — | 0110-giac-2.js |
| countEq | 5732 | 1 | — | 0110-giac-2.js |
| formProblems | 5734 | 36 | — | 0110-giac-2.js |
| formMissing | 5771 | 9 | — | 0110-giac-2.js |
| openForm | 5781 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5902 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5964 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5988 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6038 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6042 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6077 | 7 | — | 0110-giac-2.js |
| showCellPos | 6084 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6089 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6117 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6127 | 1 | — | 0110-giac-2.js |
| buildEquations | 6128 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6162 | 2 | — | 0110-giac-2.js |
| removeEquation | 6164 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6175 | 6 | — | 0110-giac-2.js |
| eqSide | 6182 | 5 | — | 0110-giac-2.js |
| solveExpr | 6187 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6201 | 4 | — | 0110-giac-2.js |
| closeForm | 6205 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6217 | 4 | — | 0110-giac-2.js |
| focusBox | 6224 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6233 | 11 | — | 0110-giac-2.js |
| formEnter | 6247 | 17 | — | 0110-giac-2.js |
| formChanged | 6264 | 63 | — | 0110-giac-2.js |
| revealResult | 6331 | 14 | — | 0110-giac-2.js |
| formInsert | 6346 | 17 | — | 0110-giac-2.js |
| formCalculate | 6363 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6388 | 8 | — | 0110-giac-2.js |
| formRestore | 6396 | 8 | — | 0110-giac-2.js |
| formRemember | 6405 | 19 | — | 0110-giac-2.js |
| keepDraft | 6427 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6432 | 5 | — | 0110-giac-2.js |
| formStep | 6438 | 14 | — | 0110-giac-2.js |
| formClear | 6452 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6463 | 23 | — | 0110-giac-2.js |
| matrixCells | 6487 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6497 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6510 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6527 | 11 | — | 0110-giac-2.js |
| pasteValue | 6540 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6548 | 10 | — | 0110-giac-2.js |
| pastedValues | 6559 | 12 | — | 0110-giac-2.js |
| pasteText | 6573 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6579 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6646 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6655 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6684 | 27 | — | 0110-giac-2.js |
| parseBlock | 6711 | 17 | — | 0110-giac-2.js |
| formPaste | 6728 | 42 | — | 0110-giac-2.js |
| splitTop | 6772 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6783 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6826 | 8 | — | 0110-giac-2.js |
| hasX | 6840 | 1 | — | 0110-giac-2.js |
| hasVar | 6841 | 1 | — | 0110-giac-2.js |
| r6 | 6842 | 1 | — | 0110-giac-2.js |
| eqVars | 6843 | 4 | — | 0110-giac-2.js |
| formGraphable | 6847 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6867 | 11 | — | 0110-giac-2.js |
| around | 6878 | 1 | — | 0110-giac-2.js |
| pairText | 6879 | 1 | — | 0110-giac-2.js |
| formGraph | 6880 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6964 | 11 | — | 0120-giac-3.js |
| plotSystem | 6976 | 15 | — | 0120-giac-3.js |
| matrixRows | 7002 | 15 | — | 0120-giac-3.js |
| graphRoute | 7017 | 32 | — | 0120-giac-3.js |
| graphOf | 7049 | 23 | — | 0120-giac-3.js |
| graphLabel | 7073 | 2 | — | 0120-giac-3.js |
| plottable | 7080 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7089 | 1 | — | 0120-giac-3.js |
| beforeClose | 7091 | 4 | — | 0120-giac-3.js |
| selectBox | 7097 | 17 | — | 0120-giac-3.js |
| firstPart | 7116 | 5 | — | 0120-giac-3.js |
| referenceParts | 7132 | 5 | — | 0120-giac-3.js |
| referenceText | 7137 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7138 | 1 | — | 0120-giac-3.js |
| lineRefs | 7139 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7140 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7162 | 18 | — | 0120-giac-3.js |
| insertText | 7183 | 7 | — | 0120-giac-3.js |
| wrapValue | 7190 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7204 | 7 | — | 0120-giac-3.js |
| roundHowText | 7212 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7218 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7243 | 4 | — | 0120-giac-3.js |
| halfUlp | 7248 | 5 | — | 0120-giac-3.js |
| keptValue | 7260 | 7 | — | 0120-giac-3.js |
| applyUnc | 7269 | 10 | — | 0120-giac-3.js |
| settlePM | 7283 | 1 | — | 0120-giac-3.js |
| settleUnc | 7288 | 21 | — | 0120-giac-3.js |
| pmRight | 7327 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7328 | 1 | — | 0120-giac-3.js |
| lossKind | 7329 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7344 | 1 | — | 0120-giac-3.js |
| lossFound | 7347 | 17 | — | 0120-giac-3.js |
| settleLoss | 7366 | 31 | — | 0120-giac-3.js |
| lossPreview | 7399 | 6 | — | 0120-giac-3.js |
| decParts | 7407 | 6 | — | 0120-giac-3.js |
| sigDigits | 7414 | 1 | — | 0120-giac-3.js |
| roundSig | 7416 | 12 | — | 0120-giac-3.js |
| decAgree | 7429 | 7 | — | 0120-giac-3.js |
| curPrecision | 7437 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7441 | 1 | — | 0120-giac-3.js |
| ansBack | 7457 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7476 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7479 | 1 | — | 0120-giac-3.js |
| bigTried | 7480 | 1 | — | 0120-giac-3.js |
| hpGet | 7481 | 1 | — | 0120-giac-3.js |
| selUnc | 7485 | 5 | — | 0120-giac-3.js |
| lineUsable | 7491 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7493 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7497 | 5 | — | 0120-giac-3.js |
| refApprox | 7503 | 10 | — | 0120-giac-3.js |
| refineRefs | 7517 | 30 | — | 0120-giac-3.js |
| lineAgain | 7552 | 1 | — | 0120-giac-3.js |
| bigExact | 7553 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7595 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7607 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7613 | 4 | — | 0120-giac-3.js |
| insertResult | 7618 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7656 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7665 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7667 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7673 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7674 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7682 | 1 | — | 0120-giac-3.js |
| renderHistory | 7690 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7729 | 4 | — | 0120-giac-3.js |
| drawOlder | 7733 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7748 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7752 | 12 | — | 0120-giac-3.js |
| historyItem | 7765 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7828 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7854 | 16 | — | 0120-giac-3.js |
| oneItems | 7875 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7876 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7877 | 11 | — | 0120-giac-3.js |
| oneLines | 7888 | 14 | — | 0120-giac-3.js |
| edgeFade | 7904 | 6 | — | 0120-giac-3.js |
| fadeSel | 7914 | 1 | — | 0120-giac-3.js |
| fadesIn | 7915 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7928 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7937 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7963 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8014 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8015 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8023 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8057 | 89 | — | 0120-giac-3.js |
| functionOfX | 8149 | 8 | — | 0120-giac-3.js |
| outerParens | 8158 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8177 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8236 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8246 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8256 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8269 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8273 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8285 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8296 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8299 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8319 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8325 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8326 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8333 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8360 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8380 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8490 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8532 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8721 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8786 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8818 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8838 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9950 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9962 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9985 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9988 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9992 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10009 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10010 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10022 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10033 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10095 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10134 | 114 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 10249 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10291 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10298 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10299 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10312 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10313 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10314 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10320 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10346 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10354 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10420 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10462 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10471 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10480 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10489 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10499 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10513 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10529 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10534 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10546 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10547 | 1 | — | 0150-a-line-of-the.js |
| quoted | 10548 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10549 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10550 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10554 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10557 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10568 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10569 | 11 | — | 0150-a-line-of-the.js |
| editRefs | 10584 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10598 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10599 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10601 | 30 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10636 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10652 | 15 | — | 0150-a-line-of-the.js |
| isAnsNow | 10670 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10671 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10682 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10695 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10729 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10742 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10882 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10891 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10908 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10917 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10938 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10944 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10965 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10971 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10981 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10996 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11028 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11033 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11072 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11091 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11135 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11202 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11210 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11230 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11235 | 14 | — | 0160-examples.js |
| runStarter | 11249 | 6 | nextOpts | 0160-examples.js |
| useExample | 11397 | 5 | — | 0160-examples.js |
| openExamples | 11402 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11436 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11471 | 7 | — | 0170-catalogs.js |
| catName | 11515 | 1 | — | 0170-catalogs.js |
| openCatalog | 11634 | 73 | — | 0170-catalogs.js |
| catalogRow | 11707 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11740 | 11 | — | 0170-catalogs.js |
| useItem | 11751 | 5 | — | 0170-catalogs.js |
| unitText | 11793 | 5 | — | 0170-catalogs.js |
| loadSugData | 11798 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11805 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11833 | 16 | — | 0170-catalogs.js |
| lookupUnit | 11849 | 15 | — | 0170-catalogs.js |
| unitsIn | 11866 | 14 | — | 0170-catalogs.js |
| unitNote | 11880 | 1 | — | 0170-catalogs.js |
| conversionChips | 11882 | 13 | — | 0170-catalogs.js |
| nameChips | 11897 | 40 | — | 0170-catalogs.js |
| unitCategory | 11938 | 4 | — | 0170-catalogs.js |
| showSuggest | 11942 | 11 | — | 0170-catalogs.js |
| applySuggest | 11954 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 11975 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12015 | 62 | — | 0170-catalogs.js |
| argContext | 12082 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12100 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12135 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12163 | 1 | — | 0180-plot.js |
| topParts | 12165 | 12 | — | 0180-plot.js |
| topEquals | 12178 | 9 | — | 0180-plot.js |
| lineItems | 12190 | 28 | — | 0180-plot.js |
| equal2dKey | 12222 | 1 | — | 0180-plot.js |
| equal2dFor | 12223 | 9 | — | 0180-plot.js |
| plotItems | 12232 | 7 | — | 0180-plot.js |
| itemDefines | 12242 | 1 | — | 0180-plot.js |
| boxKind | 12255 | 1 | — | 0180-plot.js |
| tRange | 12257 | 1 | — | 0180-plot.js |
| sampleCurve | 12259 | 27 | — | 0180-plot.js |
| marchCells | 12288 | 48 | — | 0180-plot.js |
| gridAxis | 12336 | 1 | — | 0180-plot.js |
| computeImplicit | 12338 | 45 | — | 0180-plot.js |
| implicitWindow | 12384 | 8 | — | 0180-plot.js |
| shownExpr | 12395 | 1 | — | 0180-plot.js |
| setItems | 12396 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12436 | 1 | — | 0190-sliders.js |
| sliderLetters | 12438 | 13 | — | 0190-sliders.js |
| withSliders | 12452 | 4 | — | 0190-sliders.js |
| sliderOf | 12459 | 9 | — | 0190-sliders.js |
| sliderSet | 12468 | 5 | — | 0190-sliders.js |
| sliderNum | 12474 | 5 | — | 0190-sliders.js |
| sliderValues | 12479 | 5 | — | 0190-sliders.js |
| sliderShown | 12484 | 1 | — | 0190-sliders.js |
| sliderBox | 12487 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12613 | 22 | — | 0190-sliders.js |
| sliderGif | 12637 | 39 | — | 0190-sliders.js |
| frameWithBand | 12677 | 12 | — | 0190-sliders.js |
| closedCurve | 12691 | 6 | — | 0190-sliders.js |
| selfCrossings | 12703 | 35 | — | 0190-sliders.js |
| crossesItself | 12738 | 38 | — | 0190-sliders.js |
| overlapShare | 12779 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12815 | 1 | — | 0190-sliders.js |
| curveValue | 12816 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12830 | 23 | — | 0190-sliders.js |
| computeCurves | 12853 | 9 | — | 0190-sliders.js |
| curvesBox | 12863 | 8 | — | 0190-sliders.js |
| drawCurves | 12871 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12891 | 10 | — | 0190-sliders.js |
| openPlot | 12901 | 189 | — | 0190-sliders.js |
| openPlotWith | 13098 | 30 | — | 0190-sliders.js |
| askEngine | 13134 | 4 | — | 0190-sliders.js |
| numValue | 13142 | 4 | — | 0190-sliders.js |
| exactText | 13147 | 4 | — | 0190-sliders.js |
| applyPending | 13152 | 35 | — | 0190-sliders.js |
| compute | 13187 | 90 | — | 0190-sliders.js |
| autoView | 13277 | 50 | — | 0190-sliders.js |
| ctlRoom | 13328 | 4 | — | 0190-sliders.js |
| withoutRoom | 13333 | 5 | — | 0190-sliders.js |
| gifRoom | 13339 | 5 | — | 0190-sliders.js |
| niceStep | 13344 | 6 | — | 0190-sliders.js |
| engineNum | 13351 | 3 | — | 0190-sliders.js |
| fmt | 13355 | 7 | — | 0190-sliders.js |
| gridValues | 13364 | 8 | — | 0190-sliders.js |
| viewOk | 13373 | 4 | — | 0190-sliders.js |
| draw | 13377 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13488 | 27 | — | 0190-sliders.js |
| shortValue | 13517 | 10 | — | 0190-sliders.js |
| zoom | 13527 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13558 | 134 | — | 0190-sliders.js |
| showPoint | 13692 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13718 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 13767 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13768 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13773 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13789 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13793 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13794 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13809 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13835 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13842 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13857 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13898 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13902 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13903 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13905 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13914 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13925 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13936 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13947 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13971 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13984 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14005 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14012 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14019 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14038 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14056 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14058 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14071 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14098 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14100 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14105 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14118 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14126 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14128 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14147 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14170 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14176 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14183 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14202 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14228 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14240 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14253 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14260 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14261 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14263 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14264 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14270 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14287 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14314 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14382 | 56 | — | 0230-area.js |
| syncAreaBox | 14439 | 8 | — | 0230-area.js |
| setAreaOpen | 14449 | 11 | — | 0230-area.js |
| revToggled | 14462 | 11 | — | 0230-area.js |
| revFailed | 14481 | 6 | — | 0230-area.js |
| revLit | 14487 | 1 | — | 0230-area.js |
| revTo3d | 14488 | 25 | — | 0230-area.js |
| revHint | 14515 | 5 | — | 0230-area.js |
| revReady | 14522 | 7 | — | 0230-area.js |
| buildShapes | 14533 | 27 | — | 0230-area.js |
| buildShapes2d | 14560 | 1 | — | 0230-area.js |
| drawShape2d | 14563 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14574 | 19 | — | 0230-area.js |
| areaG | 14593 | 1 | — | 0230-area.js |
| areaTyped | 14597 | 1 | — | 0230-area.js |
| areaPairChanged | 14598 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14665 | 16 | — | 0230-area.js |
| findCrossings | 14683 | 32 | — | 0230-area.js |
| niceNumber | 14717 | 14 | — | 0230-area.js |
| short | 14731 | 1 | — | 0230-area.js |
| numberPart | 14733 | 4 | — | 0230-area.js |
| splitRoots | 14738 | 8 | — | 0230-area.js |
| computeArea | 14749 | 10 | — | 0230-area.js |
| areaKey | 14760 | 4 | — | 0230-area.js |
| showAreaMode | 14764 | 7 | — | 0230-area.js |
| setAreaMode | 14771 | 11 | — | 0230-area.js |
| revealArea | 14783 | 9 | — | 0230-area.js |
| computeAreaOnly | 14793 | 72 | — | 0230-area.js |
| numberPartVec | 14865 | 1 | — | 0230-area.js |
| seriesY | 14868 | 11 | — | 0230-area.js |
| drawArea | 14879 | 88 | — | 0230-area.js |
| fmtK | 14968 | 5 | — | 0230-area.js |
| revState | 14974 | 4 | — | 0230-area.js |
| revUndoable | 14978 | 12 | — | 0230-area.js |
| revRestore | 14990 | 7 | — | 0230-area.js |
| revOpen | 14998 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15017 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15018 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15020 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15024 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15034 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15037 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15050 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15084 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15091 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15099 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15119 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15129 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15133 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15188 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15190 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15328 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15355 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15435 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15577 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15609 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15622 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15638 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15639 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15641 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15653 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15666 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15673 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15677 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15688 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15894 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15911 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16077 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16095 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16098 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16122 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16142 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16149 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16174 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16187 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16253 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16367 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16402 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16415 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16444 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16466 | 1 | — | 0260-volume.js |
| shapeTo3d | 16468 | 7 | — | 0260-volume.js |
| buildVolume3d | 16475 | 141 | — | 0260-volume.js |
| volumeAuto | 16618 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16630 | 6 | — | 0260-volume.js |
| drawSphere | 16638 | 25 | — | 0260-volume.js |
| clearVolume | 16664 | 8 | — | 0260-volume.js |
| setVolumeShade | 16674 | 14 | — | 0260-volume.js |
| solidNow | 16696 | 7 | — | 0260-volume.js |
| showSolidValues | 16703 | 17 | — | 0260-volume.js |
| solidRefresh | 16721 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16726 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16733 | 30 | — | 0260-volume.js |
| volumeSetup | 16764 | 10 | — | 0260-volume.js |
| realRegion | 16784 | 9 | — | 0260-volume.js |
| findRealRegion | 16793 | 58 | — | 0260-volume.js |
| signChanges | 16852 | 9 | — | 0260-volume.js |
| polar | 16861 | 1 | — | 0260-volume.js |
| regionExpr | 16864 | 6 | — | 0260-volume.js |
| regionNumeric | 16872 | 10 | — | 0260-volume.js |
| regionDigits | 16883 | 1 | — | 0260-volume.js |
| regionExact | 16889 | 1 | — | 0260-volume.js |
| regionIntegral | 16892 | 9 | — | 0260-volume.js |
| aboutValue | 16902 | 1 | — | 0260-volume.js |
| computeVolume | 16905 | 32 | — | 0260-volume.js |
| encOffer | 16940 | 9 | — | 0260-volume.js |
| computeSurface | 16951 | 64 | — | 0260-volume.js |
| encD | 17038 | 1 | — | 0260-volume.js |
| encGrid | 17040 | 5 | — | 0260-volume.js |
| encParts | 17046 | 22 | — | 0260-volume.js |
| encEdge | 17070 | 14 | — | 0260-volume.js |
| nearSimples | 17085 | 12 | — | 0260-volume.js |
| nearSimple | 17097 | 1 | — | 0260-volume.js |
| shiftSq | 17099 | 1 | — | 0260-volume.js |
| encValues | 17101 | 1 | — | 0260-volume.js |
| encRound | 17103 | 39 | — | 0260-volume.js |
| encRect | 17144 | 33 | — | 0260-volume.js |
| encSum | 17179 | 28 | — | 0260-volume.js |
| encNumeric | 17209 | 6 | — | 0260-volume.js |
| encText | 17216 | 12 | — | 0260-volume.js |
| encExpr | 17230 | 13 | — | 0260-volume.js |
| encIntegral | 17245 | 20 | — | 0260-volume.js |
| encRegion | 17268 | 34 | — | 0260-volume.js |
| computeEnclosed | 17303 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17393 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17394 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17408 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17425 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17427 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17526 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17598 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17615 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17615 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17617 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17624 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17639 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17647 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17653 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17687 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17697 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17708 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17792 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17798 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17816 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17889 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17891 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17900 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17925 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17956 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18022 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18042 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18055 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18066 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18067 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18073 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18123 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18124 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18130 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18154 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18163 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18194 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18201 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18204 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18211 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18229 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18233 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18256 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18263 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18268 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18269 | 176 | — | 0290-3d-plot-1.js |
| zRange3d | 18446 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18459 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18509 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18517 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18533 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18567 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18585 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18586 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18593 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18599 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18611 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18616 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18631 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18650 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18671 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18721 | 10 | — | 0290-3d-plot-1.js |
| labText | 18732 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18735 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18736 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18747 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18762 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18767 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18786 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18801 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18830 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18832 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18834 | 1 | — | 0290-3d-plot-1.js |
| digits | 18836 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18846 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18850 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18857 | 29 | — | 0290-3d-plot-1.js |
| digText | 18887 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18896 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18898 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18900 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18904 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18916 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18996 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19005 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19021 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19028 | 164 | — | 0290-3d-plot-1.js |
| legend3d | 19195 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19222 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19251 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19272 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19284 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19297 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19310 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19370 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19373 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19402 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19480 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19511 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19553 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19599 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19606 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19612 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19621 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19626 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19632 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19633 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19634 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19638 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19639 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19640 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19648 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19700 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19724 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19781 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19811 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19842 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19866 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19873 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19928 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19935 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20146 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20165 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20208 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20211 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20212 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20214 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20218 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20224 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20339 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20387 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20407 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20542 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20555 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20612 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20733 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20898 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20941 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21141 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21162 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21164 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21175 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21194 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21225 | 1 | — | 0310-3d-plot-3.js |
| pp | 21227 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21230 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21237 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21247 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21254 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21292 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21332 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21340 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21347 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21377 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21379 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21386 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21403 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21417 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21492 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21607 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21677 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21706 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21759 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21784 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21843 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21855 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22107 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22111 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22894 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22907 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22928 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22959 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23179 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23180 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23182 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23191 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23192 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23194 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23197 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23198 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23204 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23215 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23216 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23229 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23262 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23274 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23294 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23317 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23341 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23362 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23377 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23397 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23422 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23432 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23455 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23484 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24006 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24012 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24014 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24033 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24091 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24095 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24101 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24109 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24121 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24321 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24324 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24327 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24328 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24329 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24355 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24362 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24374 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24383 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24403 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24426 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24432 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24436 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24455 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24493 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24537 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24571 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24573 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24574 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24580 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24582 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24594 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24607 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24619 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24630 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24649 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24662 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24684 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24691 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24703 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24708 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24753 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24781 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24796 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24833 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24901 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 25110 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25135 | 14 | — | 0380-user-definitions.js |
| noteNames | 25150 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25166 | 26 | — | 0380-user-definitions.js |
| renameDef | 25196 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25205 | 1 | — | 0380-user-definitions.js |
| openDefs | 25206 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25353 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25361 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25380 | 9 | — | 0390-exchange-rates.js |
| openRates | 25389 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25423 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25433 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25434 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25443 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25454 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25464 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25508 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25528 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25539 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25552 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25565 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25566 | 30 | selSeq | 0400-history-search-selection.js |
| selKey | 25601 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25602 | 13 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25616 | 18 | — | 0400-history-search-selection.js |
| answerNumber | 25637 | 19 | — | 0400-history-search-selection.js |
| valueNumber | 25659 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25667 | 12 | — | 0400-history-search-selection.js |
| selMore | 25679 | 69 | — | 0400-history-search-selection.js |
| numbersTo | 25749 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25754 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25765 | 5 | — | 0400-history-search-selection.js |
| tableAnswer | 25770 | 14 | — | 0400-history-search-selection.js |
| tableExpr | 25787 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 25796 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25821 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25846 | 12 | — | 0410-memory-keys.js |
| showMemory | 25858 | 6 | — | 0410-memory-keys.js |
| memOp | 25870 | 17 | memory | 0410-memory-keys.js |
| memRecall | 25887 | 3 | — | 0410-memory-keys.js |
| memAdd | 25890 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25940 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25957 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25967 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25973 | 5 | — | 0420-what-is-new.js |
| closeNews | 25980 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25981 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26026 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26049 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26050 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26053 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26064 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26066 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26095 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26105 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26110 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26119 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26169 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26171 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26187 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26196 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26205 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26223 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26245 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26263 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26272 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26289 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26292 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26298 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26307 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26317 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26328 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26351 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26372 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26373 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26387 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26393 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26399 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26414 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26518 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26525 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26553 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26559 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26568 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26575 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26584 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26589 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26594 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26595 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26596 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26605 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26610 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26621 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26628 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26652 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26655 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26672 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26703 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26710 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26713 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26716 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26720 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26731 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26750 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26965 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26983 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26985 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26993 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26996 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27005 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27012 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27019 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27047 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27048 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27052 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27064 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27078 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27140 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27173 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27262 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27275 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27308 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27371 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27373 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27409 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27416 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27418 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27419 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27421 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27421 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27422 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27424 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27426 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27427 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27430 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27434 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27434 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27436 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27437 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27438 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27440 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27442 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27455 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27461 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27464 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27465 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27469 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27530 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27540 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27550 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27653 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27728 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27778 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27851 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27891 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27896 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27902 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27960 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27967 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27969 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27989 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27990 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27991 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27993 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27996 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27997 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28043 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28058 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28062 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28068 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28074 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28120 | 1 | — | 0450-conversion.js |
| fuelFrom | 28121 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28124 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28143 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28145 | 5 | — | 0460-statistics-1.js |
| statNum | 28151 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28166 | 5 | — | 0460-statistics-1.js |
| statVal | 28175 | 4 | — | 0460-statistics-1.js |
| statPlain | 28186 | 16 | — | 0460-statistics-1.js |
| statTextTo | 28207 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28219 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28230 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28243 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28250 | 4 | — | 0460-statistics-1.js |
| statMedian | 28260 | 1 | — | 0460-statistics-1.js |
| statSum | 28264 | 5 | — | 0460-statistics-1.js |
| statOne | 28270 | 17 | — | 0460-statistics-1.js |
| allSame | 28290 | 1 | — | 0460-statistics-1.js |
| statLine | 28293 | 17 | — | 0460-statistics-1.js |
| statR2 | 28312 | 10 | — | 0460-statistics-1.js |
| statModels | 28323 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28442 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28452 | 14 | — | 0460-statistics-1.js |
| slipKey | 28494 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28496 | 155 | — | 0460-statistics-1.js |
| importDecode | 28666 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28683 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28704 | 7 | — | 0460-statistics-1.js |
| importParse | 28712 | 33 | — | 0460-statistics-1.js |
| importFailText | 28745 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28756 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28771 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28846 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28870 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28876 | 2 | — | 0460-statistics-1.js |
| noteWord | 28879 | 1 | — | 0460-statistics-1.js |
| noteUses | 28881 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28890 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29541 | 9 | — | 0460-statistics-1.js |
| DISTS | 29551 | 7 | — | 0460-statistics-1.js |
| distCheck | 29560 | 7 | — | 0460-statistics-1.js |
| distPdf | 29568 | 14 | — | 0460-statistics-1.js |
| distMoments | 29600 | 7 | — | 0470-statistics-2.js |
| distRange | 29607 | 8 | — | 0470-statistics-2.js |
| distExpr | 29621 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29638 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29681 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29709 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29725 | 8 | — | 0470-statistics-2.js |
| tickNum | 29733 | 1 | — | 0470-statistics-2.js |
| binStep | 29737 | 10 | — | 0470-statistics-2.js |
| statPoly | 29748 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29769 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29771 | 1 | — | 0470-statistics-2.js |
| statsNow | 29777 | 1 | — | 0470-statistics-2.js |
| statsWith | 29781 | 6 | — | 0470-statistics-2.js |
| statOneDec | 29792 | 20 | — | 0470-statistics-2.js |
| statSqrt | 29815 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 29829 | 734 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30563 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30926 | 1 | — | 0480-tools-1.js |
| toolMatches | 30927 | 6 | — | 0480-tools-1.js |
| toolTexts | 30938 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30951 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30960 | 4 | — | 0480-tools-1.js |
| toolMoment | 30969 | 1 | — | 0480-tools-1.js |
| toolCopy | 30970 | 1 | — | 0480-tools-1.js |
| toolKeep | 30971 | 1 | — | 0480-tools-1.js |
| toolMemo | 30973 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30974 | 1 | — | 0480-tools-1.js |
| itApi | 30975 | 8 | — | 0480-tools-1.js |
| loadCAD | 30984 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30990 | 4 | — | 0480-tools-1.js |
| cadApi | 30994 | 12 | — | 0480-tools-1.js |
| openCAD | 31006 | 4 | — | 0480-tools-1.js |
| pickCad | 31012 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31037 | 8 | — | 0480-tools-1.js |
| cadArrived | 31045 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 31072 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31075 | 4 | — | 0480-tools-1.js |
| arApi | 31081 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31088 | 3 | — | 0480-tools-1.js |
| loadTech | 31094 | 4 | — | 0480-tools-1.js |
| jsonOf | 31098 | 1 | — | 0480-tools-1.js |
| techApi | 31099 | 23 | — | 0480-tools-1.js |
| openTech | 31122 | 3 | — | 0480-tools-1.js |
| addToolLine | 31127 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31140 | 1 | — | 0480-tools-1.js |
| itKindOf | 31145 | 15 | — | 0480-tools-1.js |
| itWork | 31160 | 4 | — | 0480-tools-1.js |
| itPreview | 31165 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 31174 | 8 | — | 0480-tools-1.js |
| updateItBand | 31185 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31201 | 3 | — | 0480-tools-1.js |
| useTool | 31204 | 11 | — | 0480-tools-1.js |
| toolRow | 31215 | 5 | — | 0480-tools-1.js |
| openTools | 31220 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31263 | 2 | — | 0480-tools-1.js |
| PV | 31266 | 23 | — | 0480-tools-1.js |
| PHYS | 31291 | 144 | — | 0480-tools-1.js |
| sigDigits | 31436 | 8 | — | 0480-tools-1.js |
| sigRound | 31446 | 13 | — | 0480-tools-1.js |
| unitShow | 31460 | 1 | — | 0480-tools-1.js |
| supNum | 31461 | 1 | — | 0480-tools-1.js |
| unitDim | 31464 | 8 | — | 0480-tools-1.js |
| physValue | 31474 | 11 | — | 0480-tools-1.js |
| physParse | 31486 | 6 | — | 0480-tools-1.js |
| physSolve | 31493 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31533 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31730 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31731 | 1 | — | 0480-tools-1.js |
| prRng | 31734 | 5 | — | 0480-tools-1.js |
| prGcd | 31739 | 1 | — | 0480-tools-1.js |
| prQ | 31740 | 1 | — | 0480-tools-1.js |
| prQtext | 31741 | 1 | — | 0480-tools-1.js |
| prPoly | 31744 | 9 | — | 0480-tools-1.js |
| prMake | 31754 | 75 | — | 0480-tools-1.js |
| prSteps | 31830 | 1 | — | 0480-tools-1.js |
| prAsk | 31831 | 6 | — | 0480-tools-1.js |
| prAnswer | 31838 | 8 | — | 0480-tools-1.js |
| prParts | 31847 | 7 | — | 0480-tools-1.js |
| prJudge | 31855 | 23 | — | 0480-tools-1.js |
| prHint | 31879 | 11 | — | 0480-tools-1.js |
| prRedo | 31890 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31891 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31892 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31896 | 2 | — | 0480-tools-1.js |
| prIsIT | 31898 | 1 | — | 0480-tools-1.js |
| prSub | 31899 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31900 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31901 | 76 | — | 0480-tools-1.js |
| prAskIT | 31977 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32003 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32015 | 18 | — | 0480-tools-1.js |
| prHintIT | 32034 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32062 | 32 | — | 0480-tools-1.js |
| itGoName | 32210 | 6 | — | 0490-tools-2.js |
| itGo | 32216 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32221 | 23 | — | 0490-tools-2.js |
| openITIndex | 32244 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32258 | 13 | — | 0490-tools-2.js |
| prPrint | 32271 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32281 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32391 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32475 | 1 | — | 0490-tools-2.js |
| cardOf | 32484 | 1 | — | 0490-tools-2.js |
| levelName | 32485 | 1 | — | 0490-tools-2.js |
| openLearn | 32486 | 30 | — | 0490-tools-2.js |
| cardGraph | 32517 | 34 | — | 0490-tools-2.js |
| cardExample | 32554 | 18 | — | 0490-tools-2.js |
| cardSection | 32572 | 1 | — | 0490-tools-2.js |
| symLearned | 32589 | 1 | — | 0490-tools-2.js |
| symDictInto | 32590 | 26 | — | 0490-tools-2.js |
| symExample | 32618 | 5 | — | 0490-tools-2.js |
| symSlider | 32624 | 25 | — | 0490-tools-2.js |
| openSymCard | 32650 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32677 | 33 | — | 0490-tools-2.js |
| openCard | 32711 | 34 | — | 0490-tools-2.js |
| autoArgs | 32746 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32756 | 27 | — | 0490-tools-2.js |
| keyWhere | 32787 | 8 | — | 0490-tools-2.js |
| howShown | 32795 | 1 | — | 0490-tools-2.js |
| howGo | 32796 | 1 | — | 0490-tools-2.js |
| howRow | 32797 | 9 | — | 0490-tools-2.js |
| cardForLine | 32807 | 24 | — | 0490-tools-2.js |
| cardKeys | 32832 | 1 | — | 0490-tools-2.js |
| cardHow | 32837 | 7 | — | 0490-tools-2.js |
| lsE | 32845 | 1 | — | 0490-tools-2.js |
| lsS | 32846 | 1 | — | 0490-tools-2.js |
| lessonFill | 32857 | 10 | — | 0490-tools-2.js |
| prHow | 32868 | 1 | — | 0490-tools-2.js |
| unitSheet | 32871 | 10 | — | 0490-tools-2.js |
| newestLine | 32884 | 1 | — | 0490-tools-2.js |
| openToolId | 32885 | 1 | — | 0490-tools-2.js |
| open3dTry | 32886 | 7 | — | 0490-tools-2.js |
| needLine | 32893 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32894 | 36 | — | 0490-tools-2.js |
| openAppCard | 32930 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32949 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32954 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32962 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 32974 | 8 | — | 0500-lists.js |
| openLists | 32982 | 6 | — | 0500-lists.js |
| recalcWithDigits | 32992 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33051 | 2 | — | 0510-result-actions.js |
| copyActs | 33053 | 1 | — | 0510-result-actions.js |
| valueSheet | 33054 | 6 | — | 0510-result-actions.js |
| resultSheet | 33062 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33076 | 7 | — | 0510-result-actions.js |
| keepResult | 33088 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33255 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33457 | 33 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33492 | 10 | — | 0520-settings.js |
| fitBar | 33506 | 8 | — | 0520-settings.js |
| setPrecisionNow | 33517 | 10 | — | 0520-settings.js |
| precisionSheet | 33528 | 14 | — | 0520-settings.js |
| cycle | 33542 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33568 | 5 | — | 0530-about.js |
| shareApp | 33574 | 6 | — | 0530-about.js |
| sendFeedback | 33582 | 9 | — | 0530-about.js |
| openAbout | 33591 | 51 | — | 0530-about.js |
| loadLicenses | 33643 | 10 | — | 0530-about.js |
| openLicenses | 33653 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33683 | 1 | — | 0540-pro.js |
| proPrompt | 33689 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33726 | 5 | — | 0540-pro.js |
| openTerms | 33734 | 1 | — | 0540-pro.js |
| cautionLine | 33740 | 4 | — | 0540-pro.js |
| joinSentences | 33745 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33750 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33762 | 1 | — | 0540-pro.js |
| PRO_LINE | 33764 | 24 | — | 0540-pro.js |
| PRO_INFO | 33789 | 32 | — | 0540-pro.js |
| proFeatures | 33825 | 7 | — | 0540-pro.js |
| proIco | 33855 | 6 | — | 0540-pro.js |
| freeFeatures | 33862 | 6 | — | 0540-pro.js |
| openPro | 33868 | 7 | — | 0540-pro.js |
| proStrip | 33879 | 18 | — | 0540-pro.js |
| fillPro | 33897 | 78 | — | 0540-pro.js |
| buyPro | 33975 | 4 | — | 0540-pro.js |
| restorePro | 33979 | 5 | — | 0540-pro.js |
| proChanged | 33985 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34001 | 30 | — | 0550-export.js |
| plainNumber | 34036 | 10 | — | 0550-export.js |
| clearHistImport | 34054 | 4 | histImport | 0550-export.js |
| importHistory | 34058 | 6 | histImport | 0550-export.js |
| csvContext | 34079 | 6 | — | 0550-export.js |
| readContext | 34085 | 13 | — | 0550-export.js |
| mapSnapshot | 34098 | 1 | — | 0550-export.js |
| fitFormOk | 34103 | 1 | — | 0550-export.js |
| histArith | 34109 | 28 | — | 0550-export.js |
| histValueOk | 34137 | 1 | — | 0550-export.js |
| histDec | 34145 | 1 | — | 0550-export.js |
| histKindCell | 34153 | 1 | — | 0550-export.js |
| histValueCell | 34160 | 1 | — | 0550-export.js |
| histSolFits | 34163 | 9 | — | 0550-export.js |
| histValueFits | 34175 | 21 | — | 0550-export.js |
| histToolFromFile | 34200 | 15 | — | 0550-export.js |
| histKeyExpr | 34216 | 1 | — | 0550-export.js |
| histFromComma | 34218 | 7 | — | 0550-export.js |
| histFromFile | 34229 | 6 | — | 0550-export.js |
| histExprFromFile | 34238 | 4 | — | 0550-export.js |
| histMinute | 34244 | 1 | — | 0550-export.js |
| histFileSame | 34257 | 24 | — | 0550-export.js |
| histAnswerKey | 34284 | 6 | — | 0550-export.js |
| histSameLine | 34290 | 13 | — | 0550-export.js |
| histMergeOk | 34306 | 1 | — | 0550-export.js |
| renumberRead | 34311 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34326 | 6 | — | 0550-export.js |
| parseHistoryFile | 34333 | 91 | — | 0550-export.js |
| histLoss | 34437 | 1 | — | 0550-export.js |
| histCsvKey | 34438 | 1 | — | 0550-export.js |
| readHistoryFile | 34447 | 85 | histPinned | 0550-export.js |
| historyFileText | 34536 | 1 | — | 0550-export.js |
| exportHistory | 34539 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34570 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34575 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34583 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34593 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34599 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34608 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34626 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34656 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34679 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34686 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34721 | 7 | — | 0570-back-pause.js |
| resetKeys | 34732 | 20 | — | 0570-back-pause.js |
| resetSheet | 34752 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34777 | 12 | — | 0570-back-pause.js |
| undoReady | 34791 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34795 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34797 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34800 | 7 | — | 0570-back-pause.js |
| resetAll | 34807 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34837 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34843 | 10 | — | 0570-back-pause.js |
| resetUndo | 34853 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34913 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34922 | 9 | — | 0570-back-pause.js |
| plainObj | 34931 | 1 | — | 0570-back-pause.js |
| nameOk | 34933 | 1 | — | 0570-back-pause.js |
| textOk | 34934 | 1 | — | 0570-back-pause.js |
| defVarOk | 34935 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34936 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34939 | 2 | — | 0570-back-pause.js |
| backupValue | 34942 | 51 | — | 0570-back-pause.js |
| backupCheck | 34996 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35045 | 4 | — | 0570-back-pause.js |
| utf8Size | 35070 | 10 | — | 0570-back-pause.js |
| megabytes | 35080 | 1 | — | 0570-back-pause.js |
| groupedInt | 35081 | 1 | — | 0570-back-pause.js |
| backupOver | 35083 | 35 | — | 0570-back-pause.js |
| backupData | 35119 | 23 | — | 0570-back-pause.js |
| backupExport | 35142 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35179 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35193 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35211 | 13 | — | 0570-back-pause.js |
| backupArrived | 35225 | 7 | — | 0570-back-pause.js |
| backupSheet | 35233 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35263 | 12 | — | 0570-back-pause.js |
| backupApply | 35275 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35323 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35324 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35357 | 3 | — | 0580-boot.js |
| activeSkin | 35360 | 1 | — | 0580-boot.js |
| skinFace | 35362 | 6 | — | 0580-boot.js |
| openSettingAt | 35369 | 8 | — | 0580-boot.js |
| openThemes | 35378 | 5 | — | 0580-boot.js |
| closeSkinTip | 35388 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35389 | 21 | skinTip | 0580-boot.js |
| tellBars | 35413 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35423 | 7 | — | 0580-boot.js |
| addKeyHint | 35431 | 4 | — | 0580-boot.js |
| syncKeyHints | 35435 | 6 | — | 0580-boot.js |
| fitKeyHints | 35443 | 13 | — | 0580-boot.js |
| applyTheme | 35457 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35488 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35512 | 20 | — | 0580-boot.js |
| chooseLanguage | 35535 | 5 | — | 0580-boot.js |
| langAutoLabel | 35541 | 5 | — | 0580-boot.js |
| langAutoNote | 35546 | 1 | — | 0580-boot.js |
| setLanguage | 35547 | 25 | — | 0580-boot.js |
| boot | 35596 | 28 | — | 0580-boot.js |
| startupMark | 35629 | 8 | — | 0580-boot.js |
| startEngine | 35637 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |

# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 34,732、ページの関数の一番上の関数 1,521、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21630 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29103 | 700 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28229 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23003 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21374 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4789 | 233 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26088 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24420 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15230 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 32452 | 202 | settings | 0520-settings.js |
| liquidPaint | 20460 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 23640 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8218 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 30763 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19454 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12473 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 17793 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15453 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18550 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20252 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 29803 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 27834 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 24701 | 148 | user definitions | 0380-user-definitions.js |
| PHYS | 30521 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16016 | 141 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 14977 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 14733 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13109 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 19926 | 133 | 3D plot | 0300-3d-plot-2.js |
| casTry | 4227 | 130 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10477 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1306 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2296 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26318 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1205 | 13 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 9949 | 33 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1313 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1802 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2037 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 24875 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7386 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2261 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 24981 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28107 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1310 | 45 | 2 | keepLine, releaseKept |
| histSel | 1286 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1315 | 7 | 2 | liveCell, liveCellOff |
| page | 1597 | 7 | 2 | setPage, settingsChanged |
| sugData | 11362 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 34360 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1286 | 4 | 2 | closeNews, showNews |
| fromBand | 1316 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4766 | 3 | 2 | commit, commitWork |
| skinTip | 34425 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1286 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1315 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1386 | 2 | 2 | autoFold, foldKeys |
| stopping | 4766 | 2 | 2 | commit, commitWork |
| refitT | 569 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 631 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1286 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1314 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4766 | 1 | 2 | commitWork, startEngine |
| nextOpts | 10808 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11362 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11362 | 1 | 2 | keepLine, updateSuggest |
| histImport | 33234 | 1 | 2 | clearHistImport, importHistory |
| S | 601 | 79 | 1 | openSettings |
| NF | 671 | 45 | 1 | applyNumFmt |
| commaMode | 671 | 36 | 1 | applyNumFmt |
| engineReady | 2823 | 11 | 1 | startEngine |
| ansNos | 1221 | 8 | 1 | setAnsNos |
| PRO | 822 | 6 | 1 | proChanged |
| keysFolded | 1846 | 6 | 1 | foldKeys |
| dualKeys | 1802 | 5 | 1 | applyDualKeys |
| histTouching | 1329 | 4 | 1 | histTouchEnd |
| rpnKeys | 1755 | 4 | 1 | buildKeypad |
| digitsSeen | 25538 | 4 | 1 | digitsMark |
| histReveal | 1319 | 3 | 1 | revealHistLine |
| pinch | 1446 | 3 | 1 | bindPinch |
| olderJob | 7386 | 3 | 1 | renderHistory |
| engineName | 32753 | 3 | 1 | startEngine |
| toastTimer | 289 | 2 | 1 | toast |
| ansFromPage | 458 | 2 | 1 | setAnsFromPage |
| memory | 1288 | 2 | 1 | memOp |
| liveRes | 1314 | 2 | 1 | showPreview |
| progEl | 1974 | 2 | 1 | progBand |
| previewTimer | 2823 | 2 | 1 | exprChanged |
| busyTimer | 4766 | 2 | 1 | commitWork |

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
| varText | 1583 | 1 | — | 0080-elements-1.js |
| makeKey | 1622 | 44 | — | 0080-elements-1.js |
| bindPress | 1669 | 26 | — | 0080-elements-1.js |
| openVarPop | 1698 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1712 | 1 | — | 0080-elements-1.js |
| symPage | 1716 | 22 | — | 0080-elements-1.js |
| symFields | 1739 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1756 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1804 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 1827 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 1828 | 12 | — | 0080-elements-1.js |
| foldKeys | 1847 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 1863 | 35 | — | 0080-elements-1.js |
| setPage | 1898 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 1911 | 13 | — | 0080-elements-1.js |
| updateToolbar | 1924 | 9 | — | 0080-elements-1.js |
| progOn | 1944 | 1 | — | 0080-elements-1.js |
| progDigitOk | 1945 | 4 | — | 0080-elements-1.js |
| progType | 1950 | 7 | — | 0080-elements-1.js |
| progInt | 1958 | 5 | — | 0080-elements-1.js |
| progParts | 1963 | 11 | — | 0080-elements-1.js |
| progBand | 1975 | 10 | progEl | 0080-elements-1.js |
| progSave | 1985 | 1 | — | 0080-elements-1.js |
| rpnClean | 2001 | 9 | — | 0080-elements-1.js |
| rpnItem | 2011 | 8 | — | 0080-elements-1.js |
| rpnLine | 2020 | 1 | — | 0080-elements-1.js |
| rpnFill | 2022 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2029 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2036 | 1 | — | 0080-elements-1.js |
| rpnSave | 2038 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2039 | 1 | — | 0080-elements-1.js |
| rpnKey | 2043 | 7 | — | 0080-elements-1.js |
| rpnArg | 2053 | 14 | — | 0080-elements-1.js |
| rpnWork | 2070 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2080 | 1 | — | 0080-elements-1.js |
| rpnTake | 2081 | 15 | — | 0080-elements-1.js |
| rpnOp | 2096 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2121 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2132 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2143 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2149 | 7 | — | 0080-elements-1.js |
| rpnShown | 2160 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2173 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2204 | 6 | — | 0080-elements-1.js |
| progRefresh | 2211 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2216 | 37 | progSeq | 0080-elements-1.js |
| offerUndo | 2262 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2267 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2285 | 8 | — | 0080-elements-1.js |
| tgt | 2297 | 1 | — | 0080-elements-1.js |
| targetChanged | 2298 | 1 | — | 0080-elements-1.js |
| boxSelected | 2300 | 1 | — | 0080-elements-1.js |
| insert | 2301 | 32 | — | 0080-elements-1.js |
| naturalKey | 2338 | 17 | — | 0080-elements-1.js |
| naturalMove | 2357 | 11 | — | 0080-elements-1.js |
| mlOn | 2375 | 1 | — | 0080-elements-1.js |
| mlLoad | 2376 | 10 | — | 0080-elements-1.js |
| mlSetup | 2387 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2416 | 1 | — | 0080-elements-1.js |
| mlFromField | 2419 | 12 | — | 0080-elements-1.js |
| mlChanged | 2432 | 12 | — | 0080-elements-1.js |
| mlTidy | 2447 | 5 | — | 0080-elements-1.js |
| mlWords | 2453 | 5 | — | 0080-elements-1.js |
| mlTeX | 2463 | 15 | — | 0080-elements-1.js |
| mlInsert | 2479 | 11 | — | 0080-elements-1.js |
| mlAction | 2491 | 9 | — | 0080-elements-1.js |
| action | 2500 | 86 | — | 0080-elements-1.js |
| toggleKeyboard | 2587 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2705 | 14 | — | 0080-elements-1.js |
| autosize | 2719 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2741 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2748 | 15 | — | 0080-elements-1.js |
| revealX | 2763 | 15 | — | 0080-elements-1.js |
| focusExpr | 2778 | 10 | — | 0080-elements-1.js |
| normalizeJa | 2792 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2808 | 5 | — | 0090-elements-2.js |
| normalizeField | 2813 | 7 | — | 0090-elements-2.js |
| noteField | 2830 | 9 | — | 0090-elements-2.js |
| stepField | 2839 | 13 | — | 0090-elements-2.js |
| syncTyping | 2854 | 1 | — | 0090-elements-2.js |
| exprChanged | 2855 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 2876 | 1 | — | 0090-elements-2.js |
| updateMathView | 2880 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 2910 | 8 | — | 0090-elements-2.js |
| mathMarks | 2921 | 9 | — | 0090-elements-2.js |
| naturalSource | 2933 | 8 | — | 0090-elements-2.js |
| revealAt | 2941 | 10 | — | 0090-elements-2.js |
| revealIn | 2952 | 5 | — | 0090-elements-2.js |
| inputNotes | 2986 | 72 | — | 0090-elements-2.js |
| withNotes | 3059 | 10 | — | 0090-elements-2.js |
| previewFor | 3071 | 26 | — | 0090-elements-2.js |
| runPreview | 3097 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3135 | 16 | — | 0090-elements-2.js |
| shownText | 3152 | 6 | — | 0090-elements-2.js |
| displayResult | 3158 | 6 | — | 0090-elements-2.js |
| copyResultText | 3166 | 5 | — | 0090-elements-2.js |
| latexOf | 3174 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3208 | 20 | — | 0090-elements-2.js |
| ungroupText | 3230 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3236 | 4 | — | 0090-elements-2.js |
| resultText | 3240 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3251 | 40 | — | 0090-elements-2.js |
| supText | 3304 | 1 | — | 0090-elements-2.js |
| topApprox | 3306 | 13 | — | 0090-elements-2.js |
| resultLines | 3320 | 7 | — | 0090-elements-2.js |
| hasUnits | 3328 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3333 | 7 | — | 0090-elements-2.js |
| numberNodes | 3343 | 41 | — | 0090-elements-2.js |
| plainInto | 3385 | 13 | — | 0090-elements-2.js |
| groupText | 3404 | 14 | — | 0090-elements-2.js |
| mathWords | 3422 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3486 | 8 | — | 0090-elements-2.js |
| mjLoad | 3500 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3520 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3557 | 7 | — | 0090-elements-2.js |
| showResult | 3564 | 20 | — | 0090-elements-2.js |
| fitLines | 3586 | 27 | — | 0090-elements-2.js |
| mathResult | 3619 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3759 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3760 | 6 | — | 0090-elements-2.js |
| endsOpen | 3767 | 1 | — | 0090-elements-2.js |
| localMessage | 3768 | 13 | — | 0090-elements-2.js |
| sayable | 3789 | 1 | — | 0090-elements-2.js |
| POLE | 3790 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3791 | 1 | — | 0090-elements-2.js |
| typedCall | 3793 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3804 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3817 | 1 | — | 0100-giac-1.js |
| casKind | 3818 | 15 | — | 0100-giac-1.js |
| casRuleForm | 3837 | 11 | — | 0100-giac-1.js |
| casUnsolved | 3849 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 3859 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 3869 | 10 | — | 0100-giac-1.js |
| casHint | 3881 | 13 | — | 0100-giac-1.js |
| casLoad | 3897 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 3901 | 9 | — | 0100-giac-1.js |
| casFailText | 3912 | 1 | — | 0100-giac-1.js |
| casPlain | 3919 | 1 | — | 0100-giac-1.js |
| casShownPlain | 3920 | 1 | — | 0100-giac-1.js |
| casPlainReply | 3925 | 6 | — | 0100-giac-1.js |
| casSame | 3932 | 5 | — | 0100-giac-1.js |
| casNum | 3953 | 6 | — | 0100-giac-1.js |
| casClose | 3961 | 5 | — | 0100-giac-1.js |
| ckVerdict | 3966 | 1 | — | 0100-giac-1.js |
| listOf | 3967 | 1 | — | 0100-giac-1.js |
| casCheck | 3968 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4076 | 5 | — | 0100-giac-1.js |
| casDefinite | 4086 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4138 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4170 | 23 | — | 0100-giac-1.js |
| topSplit | 4194 | 9 | — | 0100-giac-1.js |
| casAngled | 4209 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4215 | 12 | — | 0100-giac-1.js |
| casTry | 4227 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4362 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4381 | 65 | — | 0100-giac-1.js |
| topArgs | 4447 | 10 | — | 0100-giac-1.js |
| engineForm | 4461 | 77 | — | 0100-giac-1.js |
| exactAgain | 4549 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4560 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4597 | 15 | — | 0100-giac-1.js |
| quantityName | 4612 | 1 | — | 0100-giac-1.js |
| dimText | 4614 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4626 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4631 | 25 | — | 0100-giac-1.js |
| showPreview | 4664 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4676 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4677 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4678 | 35 | — | 0100-giac-1.js |
| inchHint | 4716 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4727 | 1 | — | 0100-giac-1.js |
| symbolNote | 4728 | 18 | — | 0100-giac-1.js |
| inchNote | 4746 | 11 | — | 0100-giac-1.js |
| cutMessage | 4758 | 6 | — | 0100-giac-1.js |
| commit | 4777 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4789 | 233 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5037 | 1 | — | 0100-giac-1.js |
| keptStale | 5038 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5040 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5044 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5051 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5095 | 19 | — | 0100-giac-1.js |
| releaseKept | 5116 | 31 | kept | 0100-giac-1.js |
| keptCut | 5152 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5200 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5224 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5234 | 16 | — | 0100-giac-1.js |
| definitionMade | 5250 | 27 | — | 0100-giac-1.js |
| setInput | 5278 | 8 | — | 0100-giac-1.js |
| ansResolved | 5292 | 13 | — | 0110-giac-2.js |
| ansAgain | 5310 | 22 | ansLater | 0110-giac-2.js |
| announce | 5355 | 7 | — | 0110-giac-2.js |
| formBoxes | 5388 | 1 | — | 0110-giac-2.js |
| cfRow | 5390 | 1 | — | 0110-giac-2.js |
| cfCol | 5391 | 1 | — | 0110-giac-2.js |
| cfOp | 5392 | 1 | — | 0110-giac-2.js |
| cfBig | 5393 | 1 | — | 0110-giac-2.js |
| cfT | 5394 | 1 | — | 0110-giac-2.js |
| cfLbl | 5395 | 1 | — | 0110-giac-2.js |
| textWidth | 5495 | 1 | — | 0110-giac-2.js |
| cfTeX | 5497 | 1 | — | 0110-giac-2.js |
| renderTeX | 5498 | 4 | — | 0110-giac-2.js |
| scanBox | 5506 | 11 | — | 0110-giac-2.js |
| boxText | 5518 | 5 | — | 0110-giac-2.js |
| isName | 5523 | 1 | — | 0110-giac-2.js |
| asUnknown | 5526 | 5 | — | 0110-giac-2.js |
| formUnknown | 5534 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5536 | 9 | — | 0110-giac-2.js |
| formVar | 5546 | 5 | — | 0110-giac-2.js |
| formValue | 5551 | 10 | — | 0110-giac-2.js |
| eqNames | 5562 | 4 | — | 0110-giac-2.js |
| countEq | 5566 | 1 | — | 0110-giac-2.js |
| formProblems | 5568 | 36 | — | 0110-giac-2.js |
| formMissing | 5605 | 9 | — | 0110-giac-2.js |
| openForm | 5615 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5736 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5798 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5822 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 5872 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 5876 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 5911 | 7 | — | 0110-giac-2.js |
| showCellPos | 5918 | 5 | — | 0110-giac-2.js |
| matrixExpr | 5923 | 26 | — | 0110-giac-2.js |
| equationsLayout | 5951 | 10 | — | 0110-giac-2.js |
| saveEqCells | 5961 | 1 | — | 0110-giac-2.js |
| buildEquations | 5962 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 5996 | 2 | — | 0110-giac-2.js |
| removeEquation | 5998 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6009 | 6 | — | 0110-giac-2.js |
| eqSide | 6016 | 5 | — | 0110-giac-2.js |
| solveExpr | 6021 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6035 | 4 | — | 0110-giac-2.js |
| closeForm | 6039 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6051 | 4 | — | 0110-giac-2.js |
| focusBox | 6058 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6067 | 11 | — | 0110-giac-2.js |
| formEnter | 6081 | 17 | — | 0110-giac-2.js |
| formChanged | 6098 | 63 | — | 0110-giac-2.js |
| revealResult | 6165 | 14 | — | 0110-giac-2.js |
| formInsert | 6180 | 17 | — | 0110-giac-2.js |
| formCalculate | 6197 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6222 | 8 | — | 0110-giac-2.js |
| formRestore | 6230 | 8 | — | 0110-giac-2.js |
| formRemember | 6239 | 19 | — | 0110-giac-2.js |
| keepDraft | 6261 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6266 | 5 | — | 0110-giac-2.js |
| formStep | 6272 | 14 | — | 0110-giac-2.js |
| formClear | 6286 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6297 | 23 | — | 0110-giac-2.js |
| matrixCells | 6321 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6331 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6344 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6361 | 6 | — | 0110-giac-2.js |
| pasteValue | 6369 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6377 | 10 | — | 0110-giac-2.js |
| pastedValues | 6388 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6399 | 48 | — | 0110-giac-2.js |
| pastedExpr | 6454 | 8 | — | 0110-giac-2.js |
| pasteToHistory | 6462 | 26 | — | 0110-giac-2.js |
| undoPasteToHistory | 6488 | 27 | — | 0110-giac-2.js |
| parseBlock | 6515 | 17 | — | 0110-giac-2.js |
| formPaste | 6532 | 42 | — | 0110-giac-2.js |
| splitTop | 6576 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6587 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6630 | 8 | — | 0110-giac-2.js |
| hasX | 6644 | 1 | — | 0110-giac-2.js |
| hasVar | 6645 | 1 | — | 0110-giac-2.js |
| r6 | 6646 | 1 | — | 0110-giac-2.js |
| eqVars | 6647 | 4 | — | 0110-giac-2.js |
| formGraphable | 6651 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6671 | 11 | — | 0110-giac-2.js |
| around | 6682 | 1 | — | 0110-giac-2.js |
| pairText | 6683 | 1 | — | 0110-giac-2.js |
| formGraph | 6684 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6768 | 11 | — | 0120-giac-3.js |
| plotSystem | 6780 | 15 | — | 0120-giac-3.js |
| matrixRows | 6806 | 15 | — | 0120-giac-3.js |
| graphRoute | 6821 | 32 | — | 0120-giac-3.js |
| graphOf | 6853 | 23 | — | 0120-giac-3.js |
| graphLabel | 6877 | 2 | — | 0120-giac-3.js |
| plottable | 6884 | 3 | — | 0120-giac-3.js |
| updateNextBox | 6893 | 1 | — | 0120-giac-3.js |
| beforeClose | 6895 | 4 | — | 0120-giac-3.js |
| selectBox | 6901 | 17 | — | 0120-giac-3.js |
| firstPart | 6920 | 5 | — | 0120-giac-3.js |
| lineRefs | 6932 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 6933 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 6955 | 16 | — | 0120-giac-3.js |
| insertText | 6974 | 7 | — | 0120-giac-3.js |
| wrapValue | 6981 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 6995 | 7 | — | 0120-giac-3.js |
| roundHowText | 7003 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7009 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7034 | 4 | — | 0120-giac-3.js |
| halfUlp | 7039 | 5 | — | 0120-giac-3.js |
| applyUnc | 7046 | 9 | — | 0120-giac-3.js |
| settlePM | 7059 | 1 | — | 0120-giac-3.js |
| settleUnc | 7064 | 14 | — | 0120-giac-3.js |
| pmRight | 7096 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7097 | 1 | — | 0120-giac-3.js |
| lossKind | 7098 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7113 | 1 | — | 0120-giac-3.js |
| lossFound | 7116 | 17 | — | 0120-giac-3.js |
| settleLoss | 7135 | 31 | — | 0120-giac-3.js |
| lossPreview | 7168 | 6 | — | 0120-giac-3.js |
| decParts | 7175 | 6 | — | 0120-giac-3.js |
| sigDigits | 7182 | 1 | — | 0120-giac-3.js |
| roundSig | 7184 | 12 | — | 0120-giac-3.js |
| decAgree | 7197 | 7 | — | 0120-giac-3.js |
| curPrecision | 7205 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7209 | 1 | — | 0120-giac-3.js |
| ansBack | 7225 | 10 | ansLater | 0120-giac-3.js |
| hpGet | 7239 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7241 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7245 | 5 | — | 0120-giac-3.js |
| refApprox | 7251 | 10 | — | 0120-giac-3.js |
| refineRefs | 7265 | 19 | — | 0120-giac-3.js |
| endsWithValue | 7296 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7308 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7314 | 4 | — | 0120-giac-3.js |
| insertResult | 7319 | 32 | tapRef | 0120-giac-3.js |
| addTapMark | 7353 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7362 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7364 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7370 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7371 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7379 | 1 | — | 0120-giac-3.js |
| renderHistory | 7387 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7426 | 4 | — | 0120-giac-3.js |
| drawOlder | 7430 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7445 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7449 | 12 | — | 0120-giac-3.js |
| historyItem | 7462 | 52 | — | 0120-giac-3.js |
| fitResultBox | 7516 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7542 | 16 | — | 0120-giac-3.js |
| oneItems | 7563 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7564 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7565 | 11 | — | 0120-giac-3.js |
| oneLines | 7576 | 14 | — | 0120-giac-3.js |
| edgeFade | 7592 | 6 | — | 0120-giac-3.js |
| fadeSel | 7602 | 1 | — | 0120-giac-3.js |
| fadesIn | 7603 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7616 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7625 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7651 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7702 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7703 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7711 | 32 | sheetResolve | 0120-giac-3.js |
| historyMenu | 7743 | 89 | — | 0120-giac-3.js |
| functionOfX | 7835 | 8 | — | 0120-giac-3.js |
| outerParens | 7844 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 7863 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 7922 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 7932 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 7942 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 7955 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 7959 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 7971 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 7982 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 7985 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8005 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8011 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8012 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8019 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8046 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8066 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8176 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8218 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8407 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8472 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8504 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8524 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9636 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9648 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9671 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9674 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9678 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9695 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9696 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9708 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9719 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 9781 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 9820 | 112 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 9933 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 9975 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 9982 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 9983 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 9996 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 9997 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 9998 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10004 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10030 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10038 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10104 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10146 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10155 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10164 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10173 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10183 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10197 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10213 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10218 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10230 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10231 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10232 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10233 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10237 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10240 | 7 | — | 0150-a-line-of-the.js |
| ansIdx | 10248 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10249 | 9 | — | 0150-a-line-of-the.js |
| snapEntry | 10261 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10262 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10264 | 26 | — | 0150-a-line-of-the.js |
| editDependents | 10292 | 12 | — | 0150-a-line-of-the.js |
| isAnsNow | 10307 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10308 | 10 | — | 0150-a-line-of-the.js |
| redrawEntries | 10318 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10331 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10365 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10377 | 91 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10469 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10478 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10495 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10504 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10525 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10531 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10552 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10558 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10568 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10583 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10615 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10620 | 36 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 10657 | 9 | undoText | 0150-a-line-of-the.js |
| panel | 10670 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 10714 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 10781 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 10789 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 10809 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 10814 | 14 | — | 0160-examples.js |
| runStarter | 10828 | 6 | nextOpts | 0160-examples.js |
| useExample | 10976 | 5 | — | 0160-examples.js |
| openExamples | 10981 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11015 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11050 | 7 | — | 0170-catalogs.js |
| catName | 11094 | 1 | — | 0170-catalogs.js |
| openCatalog | 11229 | 73 | — | 0170-catalogs.js |
| catalogRow | 11302 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11335 | 11 | — | 0170-catalogs.js |
| useItem | 11346 | 5 | — | 0170-catalogs.js |
| unitText | 11388 | 5 | — | 0170-catalogs.js |
| loadSugData | 11393 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11400 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11428 | 11 | — | 0170-catalogs.js |
| lookupUnit | 11439 | 15 | — | 0170-catalogs.js |
| unitsIn | 11456 | 14 | — | 0170-catalogs.js |
| unitNote | 11470 | 1 | — | 0170-catalogs.js |
| conversionChips | 11472 | 13 | — | 0170-catalogs.js |
| nameChips | 11487 | 40 | — | 0170-catalogs.js |
| unitCategory | 11528 | 4 | — | 0170-catalogs.js |
| showSuggest | 11532 | 11 | — | 0170-catalogs.js |
| applySuggest | 11544 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 11565 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11605 | 62 | — | 0170-catalogs.js |
| argContext | 11672 | 18 | — | 0170-catalogs.js |
| updateArgHint | 11690 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 11725 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 11753 | 1 | — | 0180-plot.js |
| topParts | 11755 | 12 | — | 0180-plot.js |
| topEquals | 11768 | 9 | — | 0180-plot.js |
| lineItems | 11780 | 28 | — | 0180-plot.js |
| equal2dKey | 11812 | 1 | — | 0180-plot.js |
| equal2dFor | 11813 | 9 | — | 0180-plot.js |
| plotItems | 11822 | 7 | — | 0180-plot.js |
| boxKind | 11830 | 1 | — | 0180-plot.js |
| tRange | 11832 | 1 | — | 0180-plot.js |
| sampleCurve | 11834 | 27 | — | 0180-plot.js |
| marchCells | 11863 | 48 | — | 0180-plot.js |
| gridAxis | 11911 | 1 | — | 0180-plot.js |
| computeImplicit | 11913 | 45 | — | 0180-plot.js |
| implicitWindow | 11959 | 8 | — | 0180-plot.js |
| shownExpr | 11970 | 1 | — | 0180-plot.js |
| setItems | 11971 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12008 | 1 | — | 0190-sliders.js |
| sliderLetters | 12010 | 13 | — | 0190-sliders.js |
| withSliders | 12024 | 4 | — | 0190-sliders.js |
| sliderOf | 12031 | 9 | — | 0190-sliders.js |
| sliderSet | 12040 | 5 | — | 0190-sliders.js |
| sliderNum | 12046 | 5 | — | 0190-sliders.js |
| sliderValues | 12051 | 5 | — | 0190-sliders.js |
| sliderShown | 12056 | 1 | — | 0190-sliders.js |
| sliderBox | 12059 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12185 | 22 | — | 0190-sliders.js |
| sliderGif | 12209 | 39 | — | 0190-sliders.js |
| frameWithBand | 12249 | 12 | — | 0190-sliders.js |
| closedCurve | 12263 | 6 | — | 0190-sliders.js |
| selfCrossings | 12275 | 35 | — | 0190-sliders.js |
| crossesItself | 12310 | 38 | — | 0190-sliders.js |
| overlapShare | 12351 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12387 | 1 | — | 0190-sliders.js |
| curveValue | 12388 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12402 | 23 | — | 0190-sliders.js |
| computeCurves | 12425 | 9 | — | 0190-sliders.js |
| curvesBox | 12435 | 8 | — | 0190-sliders.js |
| drawCurves | 12443 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12463 | 10 | — | 0190-sliders.js |
| openPlot | 12473 | 174 | — | 0190-sliders.js |
| openPlotWith | 12655 | 30 | — | 0190-sliders.js |
| askEngine | 12691 | 4 | — | 0190-sliders.js |
| numValue | 12699 | 4 | — | 0190-sliders.js |
| exactText | 12704 | 4 | — | 0190-sliders.js |
| applyPending | 12709 | 35 | — | 0190-sliders.js |
| compute | 12744 | 84 | — | 0190-sliders.js |
| autoView | 12828 | 50 | — | 0190-sliders.js |
| ctlRoom | 12879 | 4 | — | 0190-sliders.js |
| withoutRoom | 12884 | 5 | — | 0190-sliders.js |
| gifRoom | 12890 | 5 | — | 0190-sliders.js |
| niceStep | 12895 | 6 | — | 0190-sliders.js |
| engineNum | 12902 | 3 | — | 0190-sliders.js |
| fmt | 12906 | 7 | — | 0190-sliders.js |
| gridValues | 12915 | 8 | — | 0190-sliders.js |
| viewOk | 12924 | 4 | — | 0190-sliders.js |
| draw | 12928 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13039 | 27 | — | 0190-sliders.js |
| shortValue | 13068 | 10 | — | 0190-sliders.js |
| zoom | 13078 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13109 | 134 | — | 0190-sliders.js |
| showPoint | 13243 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13269 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13315 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13316 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13321 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13337 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13341 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13342 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13357 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13383 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13390 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13405 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13446 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13450 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13451 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13453 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13462 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13473 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13484 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13495 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13519 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13532 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13553 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13560 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13567 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13586 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13604 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13606 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13619 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13646 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13648 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13653 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 13666 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 13674 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 13676 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 13695 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 13718 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 13724 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 13731 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 13750 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 13776 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 13788 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 13801 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 13808 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 13809 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 13811 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 13812 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 13818 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 13835 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 13862 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 13929 | 56 | — | 0230-area.js |
| syncAreaBox | 13986 | 8 | — | 0230-area.js |
| setAreaOpen | 13996 | 11 | — | 0230-area.js |
| revToggled | 14009 | 11 | — | 0230-area.js |
| revFailed | 14028 | 6 | — | 0230-area.js |
| revLit | 14034 | 1 | — | 0230-area.js |
| revTo3d | 14035 | 25 | — | 0230-area.js |
| revHint | 14062 | 5 | — | 0230-area.js |
| revReady | 14069 | 7 | — | 0230-area.js |
| buildShapes | 14080 | 27 | — | 0230-area.js |
| buildShapes2d | 14107 | 1 | — | 0230-area.js |
| drawShape2d | 14110 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14121 | 19 | — | 0230-area.js |
| areaG | 14140 | 1 | — | 0230-area.js |
| areaTyped | 14144 | 1 | — | 0230-area.js |
| areaPairChanged | 14145 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14212 | 16 | — | 0230-area.js |
| findCrossings | 14230 | 32 | — | 0230-area.js |
| niceNumber | 14264 | 14 | — | 0230-area.js |
| short | 14278 | 1 | — | 0230-area.js |
| numberPart | 14280 | 4 | — | 0230-area.js |
| splitRoots | 14285 | 8 | — | 0230-area.js |
| computeArea | 14296 | 9 | — | 0230-area.js |
| areaKey | 14306 | 4 | — | 0230-area.js |
| showAreaMode | 14310 | 7 | — | 0230-area.js |
| setAreaMode | 14317 | 11 | — | 0230-area.js |
| revealArea | 14329 | 9 | — | 0230-area.js |
| computeAreaOnly | 14339 | 72 | — | 0230-area.js |
| numberPartVec | 14411 | 1 | — | 0230-area.js |
| seriesY | 14414 | 11 | — | 0230-area.js |
| drawArea | 14425 | 88 | — | 0230-area.js |
| fmtK | 14514 | 5 | — | 0230-area.js |
| revState | 14520 | 4 | — | 0230-area.js |
| revUndoable | 14524 | 12 | — | 0230-area.js |
| revRestore | 14536 | 7 | — | 0230-area.js |
| revOpen | 14544 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14563 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14564 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14566 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14569 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14578 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14581 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14593 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14627 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14634 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14642 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 14662 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 14672 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 14676 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 14731 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 14733 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 14871 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 14898 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 14977 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15119 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15151 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15164 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15180 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15181 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15183 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15195 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15208 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15215 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15219 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15230 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15436 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15453 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15619 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15637 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15640 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 15664 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 15684 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 15691 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 15716 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 15729 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 15795 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 15908 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 15943 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 15956 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 15985 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16007 | 1 | — | 0260-volume.js |
| shapeTo3d | 16009 | 7 | — | 0260-volume.js |
| buildVolume3d | 16016 | 141 | — | 0260-volume.js |
| volumeAuto | 16159 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16171 | 5 | — | 0260-volume.js |
| drawSphere | 16178 | 25 | — | 0260-volume.js |
| clearVolume | 16204 | 8 | — | 0260-volume.js |
| setVolumeShade | 16214 | 14 | — | 0260-volume.js |
| solidNow | 16236 | 7 | — | 0260-volume.js |
| showSolidValues | 16243 | 17 | — | 0260-volume.js |
| solidRefresh | 16261 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16266 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16273 | 30 | — | 0260-volume.js |
| volumeSetup | 16304 | 10 | — | 0260-volume.js |
| realRegion | 16324 | 9 | — | 0260-volume.js |
| findRealRegion | 16333 | 58 | — | 0260-volume.js |
| signChanges | 16392 | 9 | — | 0260-volume.js |
| polar | 16401 | 1 | — | 0260-volume.js |
| regionExpr | 16404 | 6 | — | 0260-volume.js |
| regionNumeric | 16412 | 10 | — | 0260-volume.js |
| regionDigits | 16423 | 1 | — | 0260-volume.js |
| regionExact | 16429 | 1 | — | 0260-volume.js |
| regionIntegral | 16432 | 9 | — | 0260-volume.js |
| aboutValue | 16442 | 1 | — | 0260-volume.js |
| computeVolume | 16445 | 32 | — | 0260-volume.js |
| encOffer | 16480 | 9 | — | 0260-volume.js |
| computeSurface | 16491 | 64 | — | 0260-volume.js |
| encD | 16578 | 1 | — | 0260-volume.js |
| encGrid | 16580 | 5 | — | 0260-volume.js |
| encParts | 16586 | 22 | — | 0260-volume.js |
| encEdge | 16610 | 14 | — | 0260-volume.js |
| nearSimples | 16625 | 12 | — | 0260-volume.js |
| nearSimple | 16637 | 1 | — | 0260-volume.js |
| shiftSq | 16639 | 1 | — | 0260-volume.js |
| encValues | 16641 | 1 | — | 0260-volume.js |
| encRound | 16643 | 39 | — | 0260-volume.js |
| encRect | 16684 | 33 | — | 0260-volume.js |
| encSum | 16719 | 28 | — | 0260-volume.js |
| encNumeric | 16749 | 6 | — | 0260-volume.js |
| encText | 16756 | 12 | — | 0260-volume.js |
| encExpr | 16770 | 13 | — | 0260-volume.js |
| encIntegral | 16785 | 20 | — | 0260-volume.js |
| encRegion | 16808 | 34 | — | 0260-volume.js |
| computeEnclosed | 16843 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 16932 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 16933 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 16947 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 16964 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 16966 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17065 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17137 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17154 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17154 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17156 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17163 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17178 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17186 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17192 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17226 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17236 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17247 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17331 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17337 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17355 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17428 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17430 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17439 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17464 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17495 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17561 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17581 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17594 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17605 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17606 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17612 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 17662 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 17663 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 17669 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 17693 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 17702 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 17733 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 17740 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 17743 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 17750 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 17768 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 17772 | 13 | — | 0290-3d-plot-1.js |
| viridis | 17787 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 17792 | 1 | — | 0290-3d-plot-1.js |
| build3d | 17793 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 17968 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 17981 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18031 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18039 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18055 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18089 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18107 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18108 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18115 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18121 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18133 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18138 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18153 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18172 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18193 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18243 | 10 | — | 0290-3d-plot-1.js |
| labText | 18254 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18257 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18258 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18269 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18284 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18289 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18308 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18323 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18352 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18354 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18356 | 1 | — | 0290-3d-plot-1.js |
| digits | 18358 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18368 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18372 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18379 | 29 | — | 0290-3d-plot-1.js |
| digText | 18409 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18418 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18420 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18422 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18426 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18438 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18518 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18527 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18543 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18550 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 18714 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 18741 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 18770 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 18791 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 18803 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 18816 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 18829 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 18889 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 18892 | 12 | — | 0290-3d-plot-1.js |
| specRims | 18921 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 18999 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19030 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19072 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19118 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19125 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19131 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19140 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19145 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19151 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19152 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19153 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19157 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19158 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19159 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19167 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19219 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19243 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19300 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19330 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19361 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19385 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19392 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19447 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19454 | 177 | — | 0300-3d-plot-2.js |
| matLook | 19665 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 19684 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 19727 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 19730 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 19731 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 19733 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 19737 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 19743 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 19858 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 19906 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 19926 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20061 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20074 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20131 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20252 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20417 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20460 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 20660 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 20681 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 20683 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 20694 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 20713 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 20744 | 1 | — | 0310-3d-plot-3.js |
| pp | 20746 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 20749 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 20756 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 20766 | 5 | — | 0310-3d-plot-3.js |
| earClip | 20773 | 32 | — | 0310-3d-plot-3.js |
| revolve | 20811 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 20851 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 20859 | 5 | — | 0310-3d-plot-3.js |
| extrude | 20866 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 20896 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 20898 | 5 | — | 0310-3d-plot-3.js |
| headPts | 20905 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 20922 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 20936 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21011 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21126 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21196 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21225 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21278 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21303 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21362 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21374 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21626 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21630 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22413 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22426 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22447 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22478 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 22698 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 22699 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 22701 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 22710 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 22711 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 22713 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 22716 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 22717 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 22723 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 22734 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 22735 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 22748 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 22781 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 22793 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 22813 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 22836 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 22860 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 22881 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 22896 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 22916 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 22941 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 22951 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 22974 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23003 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23525 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23531 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23533 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 23552 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23610 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 23614 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 23620 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23628 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23640 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 23840 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 23843 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 23846 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 23847 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 23848 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 23874 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 23881 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 23893 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 23902 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 23922 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 23945 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 23951 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 23955 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 23974 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24012 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24056 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24090 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24092 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24093 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24099 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24101 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24113 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24126 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24138 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24149 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24168 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24181 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24203 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24210 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24222 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24227 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24272 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24300 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24315 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24352 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24420 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24629 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24654 | 14 | — | 0380-user-definitions.js |
| noteNames | 24669 | 10 | — | 0380-user-definitions.js |
| defineAgain | 24681 | 20 | — | 0380-user-definitions.js |
| openDefs | 24701 | 148 | — | 0380-user-definitions.js |
| updateVarsBtn | 24850 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 24858 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 24876 | 9 | — | 0390-exchange-rates.js |
| openRates | 24885 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 24919 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 24926 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 24937 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 24947 | 16 | — | 0400-history-search-selection.js |
| openHistSelect | 24982 | 15 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 24997 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25008 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25019 | 10 | selLast | 0400-history-search-selection.js |
| updateSelected | 25029 | 33 | selSeq | 0400-history-search-selection.js |
| answerNumber | 25065 | 12 | — | 0400-history-search-selection.js |
| valueNumber | 25078 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 25085 | 12 | — | 0400-history-search-selection.js |
| selMore | 25097 | 29 | — | 0400-history-search-selection.js |
| numbersTo | 25127 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25132 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25143 | 4 | — | 0400-history-search-selection.js |
| tableAnswer | 25147 | 10 | — | 0400-history-search-selection.js |
| tableExpr | 25160 | 5 | — | 0400-history-search-selection.js |
| copySelectedTable | 25165 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25190 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25215 | 12 | — | 0410-memory-keys.js |
| showMemory | 25227 | 4 | — | 0410-memory-keys.js |
| memOp | 25231 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25283 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25300 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25310 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25316 | 5 | — | 0420-what-is-new.js |
| closeNews | 25323 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25324 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25369 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25392 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25393 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25396 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25407 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25409 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25438 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25448 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25453 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25462 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25512 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 25514 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 25530 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 25539 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 25547 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 25564 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 25586 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 25604 | 7 | — | 0430-display-digits-per-screen.js |
| rowExact | 25615 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 25622 | 14 | — | 0430-display-digits-per-screen.js |
| seenExact | 25638 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 25641 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 25647 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 25656 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 25666 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 25677 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 25700 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 25721 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 25722 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 25736 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 25742 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 25748 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 25763 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtNum | 25863 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 25891 | 4 | — | 0440-everyday-calculations.js |
| readBox | 25897 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 25906 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 25913 | 4 | — | 0440-everyday-calculations.js |
| decOf | 25922 | 3 | — | 0440-everyday-calculations.js |
| decShown | 25927 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 25932 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 25933 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 25934 | 7 | — | 0440-everyday-calculations.js |
| numBox | 25943 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 25948 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 25959 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 25966 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 25990 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 25993 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26010 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26041 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26048 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26051 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26054 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26058 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26069 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26088 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26303 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26321 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26323 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26331 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26334 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26343 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26350 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26357 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26385 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26386 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26390 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26402 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26416 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26478 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 26511 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 26600 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 26613 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 26646 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 26709 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 26711 | 30 | — | 0440-everyday-calculations.js |
| investLine | 26747 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 26754 | 1 | — | 0445-everyday-calculations-2.js |
| money | 26756 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 26757 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 26759 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 26759 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 26760 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 26762 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 26764 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 26765 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 26768 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 26772 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 26772 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 26774 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 26775 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 26776 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 26778 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 26780 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 26793 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 26799 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 26802 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 26803 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 26807 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 26868 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 26878 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 26888 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 26991 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27066 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27116 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27189 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27229 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27234 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27240 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27298 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27305 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27307 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27327 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27328 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27329 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27331 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27334 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27335 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27381 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27396 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27400 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27406 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27412 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27458 | 1 | — | 0450-conversion.js |
| fuelFrom | 27459 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27462 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27481 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27483 | 5 | — | 0460-statistics-1.js |
| statNum | 27489 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27504 | 5 | — | 0460-statistics-1.js |
| statVal | 27513 | 4 | — | 0460-statistics-1.js |
| statPlain | 27524 | 16 | — | 0460-statistics-1.js |
| statTextTo | 27545 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 27557 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 27568 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 27581 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 27588 | 4 | — | 0460-statistics-1.js |
| statMedian | 27598 | 1 | — | 0460-statistics-1.js |
| statSum | 27602 | 5 | — | 0460-statistics-1.js |
| statOne | 27608 | 17 | — | 0460-statistics-1.js |
| allSame | 27628 | 1 | — | 0460-statistics-1.js |
| statLine | 27631 | 17 | — | 0460-statistics-1.js |
| statR2 | 27650 | 10 | — | 0460-statistics-1.js |
| statModels | 27661 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 27780 | 5 | — | 0460-statistics-1.js |
| noteExpand | 27790 | 14 | — | 0460-statistics-1.js |
| slipKey | 27832 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 27834 | 155 | — | 0460-statistics-1.js |
| importDecode | 28004 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28021 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28042 | 7 | — | 0460-statistics-1.js |
| importParse | 28050 | 33 | — | 0460-statistics-1.js |
| importFailText | 28083 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28094 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28109 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28184 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28209 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28215 | 2 | — | 0460-statistics-1.js |
| noteWord | 28218 | 1 | — | 0460-statistics-1.js |
| noteUses | 28220 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28229 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 28880 | 9 | — | 0460-statistics-1.js |
| DISTS | 28890 | 7 | — | 0460-statistics-1.js |
| distCheck | 28899 | 7 | — | 0460-statistics-1.js |
| distPdf | 28907 | 14 | — | 0460-statistics-1.js |
| distMoments | 28922 | 7 | — | 0470-statistics-2.js |
| distRange | 28929 | 8 | — | 0470-statistics-2.js |
| distExpr | 28943 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 28960 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29003 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29031 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29047 | 8 | — | 0470-statistics-2.js |
| tickNum | 29055 | 1 | — | 0470-statistics-2.js |
| binStep | 29059 | 10 | — | 0470-statistics-2.js |
| statPoly | 29070 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29091 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29093 | 1 | — | 0470-statistics-2.js |
| statsWith | 29097 | 6 | — | 0470-statistics-2.js |
| openStatsTool | 29103 | 700 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 29803 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30166 | 1 | — | 0480-tools-1.js |
| toolMatches | 30167 | 6 | — | 0480-tools-1.js |
| toolTexts | 30178 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30191 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30200 | 4 | — | 0480-tools-1.js |
| toolMoment | 30209 | 1 | — | 0480-tools-1.js |
| toolCopy | 30210 | 1 | — | 0480-tools-1.js |
| toolKeep | 30211 | 1 | — | 0480-tools-1.js |
| toolMemo | 30213 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30214 | 1 | — | 0480-tools-1.js |
| itApi | 30215 | 8 | — | 0480-tools-1.js |
| loadCAD | 30224 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30230 | 4 | — | 0480-tools-1.js |
| cadApi | 30234 | 12 | — | 0480-tools-1.js |
| openCAD | 30246 | 4 | — | 0480-tools-1.js |
| pickCad | 30252 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 30277 | 8 | — | 0480-tools-1.js |
| cadArrived | 30285 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30312 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30315 | 4 | — | 0480-tools-1.js |
| arApi | 30321 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30328 | 3 | — | 0480-tools-1.js |
| loadTech | 30334 | 4 | — | 0480-tools-1.js |
| jsonOf | 30338 | 1 | — | 0480-tools-1.js |
| techApi | 30339 | 23 | — | 0480-tools-1.js |
| openTech | 30362 | 3 | — | 0480-tools-1.js |
| addToolLine | 30367 | 11 | histPinned | 0480-tools-1.js |
| openToolLine | 30378 | 1 | — | 0480-tools-1.js |
| itKindOf | 30383 | 10 | — | 0480-tools-1.js |
| itWork | 30393 | 4 | — | 0480-tools-1.js |
| itPreview | 30398 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 30406 | 6 | — | 0480-tools-1.js |
| updateItBand | 30415 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30431 | 3 | — | 0480-tools-1.js |
| useTool | 30434 | 11 | — | 0480-tools-1.js |
| toolRow | 30445 | 5 | — | 0480-tools-1.js |
| openTools | 30450 | 34 | — | 0480-tools-1.js |
| PH_CATS | 30493 | 2 | — | 0480-tools-1.js |
| PV | 30496 | 23 | — | 0480-tools-1.js |
| PHYS | 30521 | 144 | — | 0480-tools-1.js |
| sigDigits | 30666 | 8 | — | 0480-tools-1.js |
| sigRound | 30676 | 13 | — | 0480-tools-1.js |
| unitShow | 30690 | 1 | — | 0480-tools-1.js |
| supNum | 30691 | 1 | — | 0480-tools-1.js |
| unitDim | 30694 | 8 | — | 0480-tools-1.js |
| physValue | 30704 | 11 | — | 0480-tools-1.js |
| physParse | 30716 | 6 | — | 0480-tools-1.js |
| physSolve | 30723 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 30763 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 30960 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 30961 | 1 | — | 0480-tools-1.js |
| prRng | 30964 | 5 | — | 0480-tools-1.js |
| prGcd | 30969 | 1 | — | 0480-tools-1.js |
| prQ | 30970 | 1 | — | 0480-tools-1.js |
| prQtext | 30971 | 1 | — | 0480-tools-1.js |
| prPoly | 30974 | 9 | — | 0480-tools-1.js |
| prMake | 30984 | 75 | — | 0480-tools-1.js |
| prSteps | 31060 | 1 | — | 0480-tools-1.js |
| prAsk | 31061 | 6 | — | 0480-tools-1.js |
| prAnswer | 31068 | 8 | — | 0480-tools-1.js |
| prParts | 31077 | 7 | — | 0480-tools-1.js |
| prJudge | 31085 | 23 | — | 0480-tools-1.js |
| prHint | 31109 | 11 | — | 0480-tools-1.js |
| prRedo | 31120 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31121 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31122 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31126 | 2 | — | 0480-tools-1.js |
| prIsIT | 31128 | 1 | — | 0480-tools-1.js |
| prSub | 31129 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31130 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31131 | 76 | — | 0480-tools-1.js |
| prAskIT | 31207 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31233 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 31245 | 18 | — | 0480-tools-1.js |
| prHintIT | 31264 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31292 | 32 | — | 0480-tools-1.js |
| itGoName | 31440 | 6 | — | 0490-tools-2.js |
| itGo | 31446 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31451 | 23 | — | 0490-tools-2.js |
| openITIndex | 31474 | 12 | — | 0490-tools-2.js |
| prPrintPage | 31488 | 13 | — | 0490-tools-2.js |
| prPrint | 31501 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 31511 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 31621 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 31705 | 1 | — | 0490-tools-2.js |
| cardOf | 31714 | 1 | — | 0490-tools-2.js |
| levelName | 31715 | 1 | — | 0490-tools-2.js |
| openLearn | 31716 | 30 | — | 0490-tools-2.js |
| cardGraph | 31747 | 34 | — | 0490-tools-2.js |
| cardExample | 31782 | 18 | — | 0490-tools-2.js |
| cardSection | 31800 | 1 | — | 0490-tools-2.js |
| symLearned | 31815 | 1 | — | 0490-tools-2.js |
| symDictInto | 31816 | 24 | — | 0490-tools-2.js |
| symExample | 31842 | 5 | — | 0490-tools-2.js |
| symSlider | 31848 | 23 | — | 0490-tools-2.js |
| openSymCard | 31872 | 25 | — | 0490-tools-2.js |
| openSymPractice | 31898 | 22 | — | 0490-tools-2.js |
| openCard | 31921 | 34 | — | 0490-tools-2.js |
| autoArgs | 31956 | 10 | — | 0490-tools-2.js |
| openAutoCard | 31966 | 27 | — | 0490-tools-2.js |
| keyWhere | 31997 | 8 | — | 0490-tools-2.js |
| howShown | 32005 | 1 | — | 0490-tools-2.js |
| howGo | 32006 | 1 | — | 0490-tools-2.js |
| howRow | 32007 | 9 | — | 0490-tools-2.js |
| cardForLine | 32017 | 24 | — | 0490-tools-2.js |
| cardKeys | 32042 | 1 | — | 0490-tools-2.js |
| cardHow | 32047 | 7 | — | 0490-tools-2.js |
| lsE | 32055 | 1 | — | 0490-tools-2.js |
| lsS | 32056 | 1 | — | 0490-tools-2.js |
| lessonFill | 32067 | 10 | — | 0490-tools-2.js |
| prHow | 32078 | 1 | — | 0490-tools-2.js |
| unitSheet | 32081 | 10 | — | 0490-tools-2.js |
| newestLine | 32094 | 1 | — | 0490-tools-2.js |
| openToolId | 32095 | 1 | — | 0490-tools-2.js |
| open3dTry | 32096 | 7 | — | 0490-tools-2.js |
| needLine | 32103 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32104 | 36 | — | 0490-tools-2.js |
| openAppCard | 32140 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32159 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32164 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32172 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 32184 | 8 | — | 0500-lists.js |
| openLists | 32192 | 6 | — | 0500-lists.js |
| recalcWithDigits | 32202 | 38 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 32255 | 2 | — | 0510-result-actions.js |
| copyActs | 32257 | 1 | — | 0510-result-actions.js |
| valueSheet | 32258 | 6 | — | 0510-result-actions.js |
| resultSheet | 32266 | 12 | — | 0510-result-actions.js |
| shownToEngine | 32280 | 7 | — | 0510-result-actions.js |
| keepResult | 32292 | 43 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 32452 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 32654 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 32687 | 10 | — | 0520-settings.js |
| fitBar | 32701 | 8 | — | 0520-settings.js |
| setPrecisionNow | 32712 | 10 | — | 0520-settings.js |
| precisionSheet | 32723 | 14 | — | 0520-settings.js |
| cycle | 32737 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 32763 | 5 | — | 0530-about.js |
| shareApp | 32769 | 6 | — | 0530-about.js |
| sendFeedback | 32777 | 9 | — | 0530-about.js |
| openAbout | 32786 | 51 | — | 0530-about.js |
| loadLicenses | 32838 | 10 | — | 0530-about.js |
| openLicenses | 32848 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| proPrompt | 32881 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 32918 | 5 | — | 0540-pro.js |
| openTerms | 32926 | 1 | — | 0540-pro.js |
| cautionLine | 32932 | 4 | — | 0540-pro.js |
| joinSentences | 32937 | 4 | — | 0540-pro.js |
| PRO_FIXED | 32942 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 32954 | 1 | — | 0540-pro.js |
| PRO_LINE | 32956 | 24 | — | 0540-pro.js |
| PRO_INFO | 32981 | 32 | — | 0540-pro.js |
| proFeatures | 33017 | 7 | — | 0540-pro.js |
| proIco | 33047 | 6 | — | 0540-pro.js |
| freeFeatures | 33054 | 6 | — | 0540-pro.js |
| openPro | 33060 | 7 | — | 0540-pro.js |
| proStrip | 33071 | 18 | — | 0540-pro.js |
| fillPro | 33089 | 78 | — | 0540-pro.js |
| buyPro | 33167 | 4 | — | 0540-pro.js |
| restorePro | 33171 | 5 | — | 0540-pro.js |
| proChanged | 33177 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 33193 | 30 | — | 0550-export.js |
| plainNumber | 33224 | 5 | — | 0550-export.js |
| clearHistImport | 33237 | 4 | histImport | 0550-export.js |
| importHistory | 33241 | 6 | histImport | 0550-export.js |
| fitFormOk | 33261 | 1 | — | 0550-export.js |
| histArith | 33262 | 16 | — | 0550-export.js |
| histValueOk | 33278 | 1 | — | 0550-export.js |
| histDec | 33286 | 1 | — | 0550-export.js |
| histKindCell | 33292 | 1 | — | 0550-export.js |
| histSolFits | 33298 | 7 | — | 0550-export.js |
| histValueFits | 33308 | 14 | — | 0550-export.js |
| histToolFromFile | 33326 | 15 | — | 0550-export.js |
| histKeyExpr | 33342 | 1 | — | 0550-export.js |
| histFromComma | 33344 | 7 | — | 0550-export.js |
| histFromFile | 33355 | 6 | — | 0550-export.js |
| histExprFromFile | 33364 | 4 | — | 0550-export.js |
| histMinute | 33370 | 1 | — | 0550-export.js |
| histFileSame | 33383 | 21 | — | 0550-export.js |
| histAnswerKey | 33407 | 6 | — | 0550-export.js |
| histSameLine | 33413 | 7 | — | 0550-export.js |
| renumberRead | 33424 | 12 | histNo | 0550-export.js |
| histTimeFromFile | 33437 | 6 | — | 0550-export.js |
| parseHistoryFile | 33444 | 66 | — | 0550-export.js |
| histCsvKey | 33517 | 1 | — | 0550-export.js |
| readHistoryFile | 33526 | 66 | histPinned | 0550-export.js |
| historyFileText | 33596 | 1 | — | 0550-export.js |
| exportHistory | 33599 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 33630 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 33635 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 33643 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 33653 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 33659 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 33668 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 33686 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 33716 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 33739 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 33746 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 33781 | 7 | — | 0570-back-pause.js |
| resetKeys | 33792 | 20 | — | 0570-back-pause.js |
| resetSheet | 33812 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 33837 | 12 | — | 0570-back-pause.js |
| undoReady | 33851 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 33855 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 33857 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 33860 | 7 | — | 0570-back-pause.js |
| resetAll | 33867 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 33897 | 5 | — | 0570-back-pause.js |
| putBackDefs | 33903 | 10 | — | 0570-back-pause.js |
| resetUndo | 33913 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 33973 | 7 | — | 0570-back-pause.js |
| backupPartOf | 33982 | 9 | — | 0570-back-pause.js |
| plainObj | 33991 | 1 | — | 0570-back-pause.js |
| nameOk | 33993 | 1 | — | 0570-back-pause.js |
| textOk | 33994 | 1 | — | 0570-back-pause.js |
| defVarOk | 33995 | 1 | — | 0570-back-pause.js |
| defFuncOk | 33996 | 1 | — | 0570-back-pause.js |
| symIdsOk | 33999 | 2 | — | 0570-back-pause.js |
| backupValue | 34002 | 44 | — | 0570-back-pause.js |
| backupCheck | 34049 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 34098 | 4 | — | 0570-back-pause.js |
| utf8Size | 34123 | 10 | — | 0570-back-pause.js |
| megabytes | 34133 | 1 | — | 0570-back-pause.js |
| groupedInt | 34134 | 1 | — | 0570-back-pause.js |
| backupOver | 34136 | 35 | — | 0570-back-pause.js |
| backupData | 34172 | 23 | — | 0570-back-pause.js |
| backupExport | 34195 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 34232 | 12 | — | 0570-back-pause.js |
| backupImportPick | 34246 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 34264 | 13 | — | 0570-back-pause.js |
| backupArrived | 34278 | 7 | — | 0570-back-pause.js |
| backupSheet | 34286 | 25 | sheetResolve | 0570-back-pause.js |
| backupApply | 34312 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 34361 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 34362 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 34395 | 3 | — | 0580-boot.js |
| activeSkin | 34398 | 1 | — | 0580-boot.js |
| skinFace | 34400 | 6 | — | 0580-boot.js |
| openSettingAt | 34407 | 8 | — | 0580-boot.js |
| openThemes | 34416 | 5 | — | 0580-boot.js |
| closeSkinTip | 34426 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 34427 | 21 | skinTip | 0580-boot.js |
| tellBars | 34451 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 34461 | 7 | — | 0580-boot.js |
| addKeyHint | 34469 | 4 | — | 0580-boot.js |
| syncKeyHints | 34473 | 6 | — | 0580-boot.js |
| fitKeyHints | 34481 | 13 | — | 0580-boot.js |
| applyTheme | 34495 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 34526 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 34550 | 20 | — | 0580-boot.js |
| chooseLanguage | 34573 | 5 | — | 0580-boot.js |
| langAutoLabel | 34579 | 5 | — | 0580-boot.js |
| langAutoNote | 34584 | 1 | — | 0580-boot.js |
| setLanguage | 34585 | 25 | — | 0580-boot.js |
| boot | 34634 | 28 | — | 0580-boot.js |
| startupMark | 34667 | 8 | — | 0580-boot.js |
| startEngine | 34675 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |

# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,450、ページの関数の一番上の関数 1,555、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21971 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29614 | 709 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28717 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23344 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21715 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4894 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26577 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24761 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15571 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33013 | 202 | settings | 0520-settings.js |
| liquidPaint | 20801 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 23981 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8463 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 31291 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19795 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12814 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 18134 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15794 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18891 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20593 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30323 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28323 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25066 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31049 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16357 | 141 | volume (3D graph) | 0260-volume.js |
| applyHistEdit | 10673 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| buildRevolution | 15318 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15074 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13450 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20267 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10821 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1368 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2358 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26807 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1266 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10196 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1375 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1864 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2099 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25238 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7620 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2323 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25366 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28596 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1372 | 45 | 2 | keepLine, releaseKept |
| histSel | 1348 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1377 | 7 | 2 | liveCell, liveCellOff |
| page | 1659 | 7 | 2 | setPage, settingsChanged |
| sugData | 11698 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35078 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1348 | 4 | 2 | closeNews, showNews |
| fromBand | 1378 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4871 | 3 | 2 | commit, commitWork |
| stopping | 4871 | 3 | 2 | commit, commitWork |
| skinTip | 35143 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1348 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1377 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1448 | 2 | 2 | autoFold, foldKeys |
| refitT | 569 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 633 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1348 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1376 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4871 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11160 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11698 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11698 | 1 | 2 | keepLine, updateSuggest |
| histImport | 33807 | 1 | 2 | clearHistImport, importHistory |
| S | 601 | 79 | 1 | openSettings |
| NF | 672 | 46 | 1 | applyNumFmt |
| commaMode | 672 | 36 | 1 | applyNumFmt |
| engineReady | 2926 | 11 | 1 | startEngine |
| ansNos | 1283 | 8 | 1 | setAnsNos |
| PRO | 859 | 6 | 1 | proChanged |
| keysFolded | 1908 | 6 | 1 | foldKeys |
| dualKeys | 1864 | 5 | 1 | applyDualKeys |
| histTouching | 1391 | 4 | 1 | histTouchEnd |
| rpnKeys | 1817 | 4 | 1 | buildKeypad |
| digitsSeen | 26024 | 4 | 1 | digitsMark |
| histReveal | 1381 | 3 | 1 | revealHistLine |
| pinch | 1508 | 3 | 1 | bindPinch |
| olderJob | 7620 | 3 | 1 | renderHistory |
| engineName | 33314 | 3 | 1 | startEngine |
| toastTimer | 289 | 2 | 1 | toast |
| ansFromPage | 458 | 2 | 1 | setAnsFromPage |
| memory | 1350 | 2 | 1 | memOp |
| liveRes | 1376 | 2 | 1 | showPreview |
| progEl | 2036 | 2 | 1 | progBand |
| previewTimer | 2926 | 2 | 1 | exprChanged |
| busyTimer | 4871 | 2 | 1 | commitWork |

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
| digitSpaces | 798 | 19 | — | 0050-number-format.js |
| formatProblem | 818 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 860 | 8 | — | 0060-pro.js |
| proOffered | 868 | 1 | — | 0060-pro.js |
| hasPro | 869 | 1 | — | 0060-pro.js |
| proGate | 940 | 6 | — | 0060-pro.js |
| maxPrecision | 946 | 1 | — | 0060-pro.js |
| try3dLeft | 956 | 4 | — | 0060-pro.js |
| can3d | 960 | 1 | — | 0060-pro.js |
| may3d | 962 | 1 | — | 0060-pro.js |
| open3dOk | 964 | 6 | — | 0060-pro.js |
| startTry3d | 970 | 6 | — | 0060-pro.js |
| endTry3d | 977 | 7 | — | 0060-pro.js |
| showTry3d | 984 | 1 | — | 0060-pro.js |
| trycadLeft | 989 | 1 | — | 0060-pro.js |
| trycadMark | 993 | 1 | — | 0060-pro.js |
| trycadWasOn | 994 | 1 | — | 0060-pro.js |
| cadOk | 995 | 12 | — | 0060-pro.js |
| endTrycad | 1007 | 6 | — | 0060-pro.js |
| left3d | 1015 | 6 | — | 0060-pro.js |
| reviewApi | 1045 | 4 | — | 0060-pro.js |
| reviewRec | 1049 | 1 | — | 0060-pro.js |
| installTime | 1057 | 6 | — | 0060-pro.js |
| reviewWhy | 1064 | 17 | — | 0060-pro.js |
| reviewMoment | 1082 | 6 | — | 0060-pro.js |
| askReview | 1088 | 6 | — | 0060-pro.js |
| reviewNote | 1094 | 1 | — | 0060-pro.js |
| noteUse | 1100 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1105 | 8 | — | 0060-pro.js |
| reviewDone | 1114 | 7 | — | 0060-pro.js |
| decimalsOnly | 1128 | 1 | — | 0060-pro.js |
| optsFor | 1129 | 4 | — | 0060-pro.js |
| addNotes | 1136 | 4 | — | 0060-pro.js |
| exactBeside | 1143 | 4 | — | 0060-pro.js |
| plainerForms | 1147 | 16 | — | 0060-pro.js |
| engineOpts | 1163 | 7 | — | 0060-pro.js |
| timeLimit | 1173 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1191 | 14 | — | 0070-history.js |
| histLineCheck | 1231 | 16 | — | 0070-history.js |
| validAnsNo | 1247 | 1 | — | 0070-history.js |
| histNoOf | 1265 | 1 | — | 0070-history.js |
| numberLines | 1268 | 6 | histNo | 0070-history.js |
| ansSkip | 1282 | 1 | — | 0070-history.js |
| setAnsNos | 1291 | 4 | ansNos | 0070-history.js |
| ansOf | 1297 | 13 | — | 0070-history.js |
| ansFollowHistory | 1312 | 12 | — | 0070-history.js |
| ansNowIndex | 1325 | 6 | — | 0070-history.js |
| saveHistoryNow | 1338 | 1 | — | 0070-history.js |
| trimHistory | 1341 | 6 | — | 0070-history.js |
| clip | 1353 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1402 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1408 | 1 | — | 0080-elements-1.js |
| histUser | 1409 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1410 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1436 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1451 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1462 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1484 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1490 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1509 | 1 | — | 0080-elements-1.js |
| pinchApply | 1512 | 9 | — | 0080-elements-1.js |
| freezeLong | 1525 | 9 | — | 0080-elements-1.js |
| thawLong | 1534 | 1 | — | 0080-elements-1.js |
| bindPinch | 1535 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1645 | 1 | — | 0080-elements-1.js |
| makeKey | 1684 | 44 | — | 0080-elements-1.js |
| bindPress | 1731 | 26 | — | 0080-elements-1.js |
| openVarPop | 1760 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1774 | 1 | — | 0080-elements-1.js |
| symPage | 1778 | 22 | — | 0080-elements-1.js |
| symFields | 1801 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1818 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1866 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 1889 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 1890 | 12 | — | 0080-elements-1.js |
| foldKeys | 1909 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 1925 | 35 | — | 0080-elements-1.js |
| setPage | 1960 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 1973 | 13 | — | 0080-elements-1.js |
| updateToolbar | 1986 | 9 | — | 0080-elements-1.js |
| progOn | 2006 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2007 | 4 | — | 0080-elements-1.js |
| progType | 2012 | 7 | — | 0080-elements-1.js |
| progInt | 2020 | 5 | — | 0080-elements-1.js |
| progParts | 2025 | 11 | — | 0080-elements-1.js |
| progBand | 2037 | 10 | progEl | 0080-elements-1.js |
| progSave | 2047 | 1 | — | 0080-elements-1.js |
| rpnClean | 2063 | 9 | — | 0080-elements-1.js |
| rpnItem | 2073 | 8 | — | 0080-elements-1.js |
| rpnLine | 2082 | 1 | — | 0080-elements-1.js |
| rpnFill | 2084 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2091 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2098 | 1 | — | 0080-elements-1.js |
| rpnSave | 2100 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2101 | 1 | — | 0080-elements-1.js |
| rpnKey | 2105 | 7 | — | 0080-elements-1.js |
| rpnArg | 2115 | 14 | — | 0080-elements-1.js |
| rpnWork | 2132 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2142 | 1 | — | 0080-elements-1.js |
| rpnTake | 2143 | 15 | — | 0080-elements-1.js |
| rpnOp | 2158 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2183 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2194 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2205 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2211 | 7 | — | 0080-elements-1.js |
| rpnShown | 2222 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2235 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2266 | 6 | — | 0080-elements-1.js |
| progRefresh | 2273 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2278 | 37 | progSeq | 0080-elements-1.js |
| offerUndo | 2324 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2329 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2347 | 8 | — | 0080-elements-1.js |
| tgt | 2359 | 1 | — | 0080-elements-1.js |
| targetChanged | 2360 | 1 | — | 0080-elements-1.js |
| boxSelected | 2362 | 1 | — | 0080-elements-1.js |
| insert | 2363 | 32 | — | 0080-elements-1.js |
| naturalKey | 2400 | 17 | — | 0080-elements-1.js |
| naturalMove | 2419 | 11 | — | 0080-elements-1.js |
| mlOn | 2437 | 1 | — | 0080-elements-1.js |
| mlLoad | 2438 | 10 | — | 0080-elements-1.js |
| mlSetup | 2449 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2478 | 1 | — | 0080-elements-1.js |
| mlFromField | 2481 | 12 | — | 0080-elements-1.js |
| mlChanged | 2494 | 12 | — | 0080-elements-1.js |
| mlTidy | 2509 | 5 | — | 0080-elements-1.js |
| mlWords | 2515 | 5 | — | 0080-elements-1.js |
| mlTeX | 2525 | 15 | — | 0080-elements-1.js |
| mlInsert | 2541 | 11 | — | 0080-elements-1.js |
| mlAction | 2553 | 9 | — | 0080-elements-1.js |
| action | 2562 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2652 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2770 | 14 | — | 0080-elements-1.js |
| autosize | 2784 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2806 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2813 | 15 | — | 0080-elements-1.js |
| revealX | 2828 | 15 | — | 0080-elements-1.js |
| focusExpr | 2843 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 2861 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 2893 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2909 | 7 | — | 0090-elements-2.js |
| normalizeField | 2916 | 7 | — | 0090-elements-2.js |
| noteField | 2933 | 9 | — | 0090-elements-2.js |
| stepField | 2942 | 13 | — | 0090-elements-2.js |
| syncTyping | 2957 | 1 | — | 0090-elements-2.js |
| exprChanged | 2958 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 2979 | 1 | — | 0090-elements-2.js |
| updateMathView | 2983 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3013 | 8 | — | 0090-elements-2.js |
| mathMarks | 3024 | 9 | — | 0090-elements-2.js |
| naturalSource | 3036 | 8 | — | 0090-elements-2.js |
| revealAt | 3044 | 10 | — | 0090-elements-2.js |
| revealIn | 3055 | 5 | — | 0090-elements-2.js |
| inputNotes | 3089 | 72 | — | 0090-elements-2.js |
| withNotes | 3162 | 10 | — | 0090-elements-2.js |
| previewFor | 3174 | 25 | — | 0090-elements-2.js |
| runPreview | 3199 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3236 | 16 | — | 0090-elements-2.js |
| shownText | 3253 | 6 | — | 0090-elements-2.js |
| displayResult | 3259 | 6 | — | 0090-elements-2.js |
| copyResultText | 3267 | 5 | — | 0090-elements-2.js |
| latexOf | 3275 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3309 | 20 | — | 0090-elements-2.js |
| ungroupText | 3331 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3337 | 4 | — | 0090-elements-2.js |
| resultText | 3341 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3352 | 40 | — | 0090-elements-2.js |
| supText | 3405 | 1 | — | 0090-elements-2.js |
| topApprox | 3407 | 13 | — | 0090-elements-2.js |
| resultLines | 3421 | 7 | — | 0090-elements-2.js |
| hasUnits | 3429 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3434 | 7 | — | 0090-elements-2.js |
| numberNodes | 3444 | 41 | — | 0090-elements-2.js |
| plainInto | 3486 | 13 | — | 0090-elements-2.js |
| groupText | 3505 | 14 | — | 0090-elements-2.js |
| mathWords | 3523 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3587 | 8 | — | 0090-elements-2.js |
| mjLoad | 3601 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3621 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3658 | 7 | — | 0090-elements-2.js |
| showResult | 3665 | 20 | — | 0090-elements-2.js |
| fitLines | 3687 | 27 | — | 0090-elements-2.js |
| mathResult | 3720 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3860 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3861 | 6 | — | 0090-elements-2.js |
| endsOpen | 3868 | 1 | — | 0090-elements-2.js |
| localMessage | 3869 | 13 | — | 0090-elements-2.js |
| sayable | 3890 | 1 | — | 0090-elements-2.js |
| POLE | 3891 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3892 | 1 | — | 0090-elements-2.js |
| typedCall | 3894 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3905 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3918 | 1 | — | 0100-giac-1.js |
| casKind | 3919 | 15 | — | 0100-giac-1.js |
| casRuleForm | 3938 | 11 | — | 0100-giac-1.js |
| casUnsolved | 3950 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 3960 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 3970 | 10 | — | 0100-giac-1.js |
| casHint | 3982 | 13 | — | 0100-giac-1.js |
| casLoad | 3998 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4002 | 9 | — | 0100-giac-1.js |
| casFailText | 4013 | 1 | — | 0100-giac-1.js |
| casPlain | 4020 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4021 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4026 | 6 | — | 0100-giac-1.js |
| casSame | 4033 | 5 | — | 0100-giac-1.js |
| casNum | 4054 | 6 | — | 0100-giac-1.js |
| casClose | 4062 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4067 | 1 | — | 0100-giac-1.js |
| listOf | 4068 | 1 | — | 0100-giac-1.js |
| casCheck | 4069 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4177 | 5 | — | 0100-giac-1.js |
| casDefinite | 4187 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4239 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4271 | 23 | — | 0100-giac-1.js |
| topSplit | 4295 | 9 | — | 0100-giac-1.js |
| casAngled | 4310 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4316 | 12 | — | 0100-giac-1.js |
| casTry | 4328 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4463 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4482 | 65 | — | 0100-giac-1.js |
| topArgs | 4548 | 10 | — | 0100-giac-1.js |
| engineForm | 4562 | 77 | — | 0100-giac-1.js |
| exactAgain | 4650 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4661 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4698 | 15 | — | 0100-giac-1.js |
| quantityName | 4713 | 1 | — | 0100-giac-1.js |
| dimText | 4715 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4727 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4732 | 25 | — | 0100-giac-1.js |
| showPreview | 4765 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4777 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4778 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4779 | 36 | — | 0100-giac-1.js |
| inchHint | 4818 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4829 | 1 | — | 0100-giac-1.js |
| symbolNote | 4832 | 20 | — | 0100-giac-1.js |
| inchNote | 4852 | 11 | — | 0100-giac-1.js |
| cutMessage | 4864 | 6 | — | 0100-giac-1.js |
| commit | 4882 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4894 | 250 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5159 | 1 | — | 0100-giac-1.js |
| keptStale | 5160 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5162 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5166 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5173 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5217 | 19 | — | 0100-giac-1.js |
| releaseKept | 5238 | 31 | kept | 0100-giac-1.js |
| keptCut | 5274 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5322 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5345 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5355 | 16 | — | 0100-giac-1.js |
| definitionMade | 5371 | 27 | — | 0100-giac-1.js |
| setInput | 5398 | 8 | — | 0100-giac-1.js |
| ansResolved | 5412 | 13 | — | 0110-giac-2.js |
| ansAgain | 5430 | 22 | ansLater | 0110-giac-2.js |
| announce | 5475 | 7 | — | 0110-giac-2.js |
| formBoxes | 5508 | 1 | — | 0110-giac-2.js |
| cfRow | 5510 | 1 | — | 0110-giac-2.js |
| cfCol | 5511 | 1 | — | 0110-giac-2.js |
| cfOp | 5512 | 1 | — | 0110-giac-2.js |
| cfBig | 5513 | 1 | — | 0110-giac-2.js |
| cfT | 5514 | 1 | — | 0110-giac-2.js |
| cfLbl | 5515 | 1 | — | 0110-giac-2.js |
| textWidth | 5615 | 1 | — | 0110-giac-2.js |
| cfTeX | 5617 | 1 | — | 0110-giac-2.js |
| renderTeX | 5618 | 4 | — | 0110-giac-2.js |
| scanBox | 5626 | 11 | — | 0110-giac-2.js |
| boxText | 5638 | 5 | — | 0110-giac-2.js |
| isName | 5643 | 1 | — | 0110-giac-2.js |
| asUnknown | 5646 | 5 | — | 0110-giac-2.js |
| formUnknown | 5654 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5656 | 9 | — | 0110-giac-2.js |
| formVar | 5666 | 5 | — | 0110-giac-2.js |
| formValue | 5671 | 10 | — | 0110-giac-2.js |
| eqNames | 5682 | 4 | — | 0110-giac-2.js |
| countEq | 5686 | 1 | — | 0110-giac-2.js |
| formProblems | 5688 | 36 | — | 0110-giac-2.js |
| formMissing | 5725 | 9 | — | 0110-giac-2.js |
| openForm | 5735 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5856 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5918 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5942 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 5992 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 5996 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6031 | 7 | — | 0110-giac-2.js |
| showCellPos | 6038 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6043 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6071 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6081 | 1 | — | 0110-giac-2.js |
| buildEquations | 6082 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6116 | 2 | — | 0110-giac-2.js |
| removeEquation | 6118 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6129 | 6 | — | 0110-giac-2.js |
| eqSide | 6136 | 5 | — | 0110-giac-2.js |
| solveExpr | 6141 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6155 | 4 | — | 0110-giac-2.js |
| closeForm | 6159 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6171 | 4 | — | 0110-giac-2.js |
| focusBox | 6178 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6187 | 11 | — | 0110-giac-2.js |
| formEnter | 6201 | 17 | — | 0110-giac-2.js |
| formChanged | 6218 | 63 | — | 0110-giac-2.js |
| revealResult | 6285 | 14 | — | 0110-giac-2.js |
| formInsert | 6300 | 17 | — | 0110-giac-2.js |
| formCalculate | 6317 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6342 | 8 | — | 0110-giac-2.js |
| formRestore | 6350 | 8 | — | 0110-giac-2.js |
| formRemember | 6359 | 19 | — | 0110-giac-2.js |
| keepDraft | 6381 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6386 | 5 | — | 0110-giac-2.js |
| formStep | 6392 | 14 | — | 0110-giac-2.js |
| formClear | 6406 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6417 | 23 | — | 0110-giac-2.js |
| matrixCells | 6441 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6451 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6464 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6481 | 11 | — | 0110-giac-2.js |
| pasteValue | 6494 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6502 | 10 | — | 0110-giac-2.js |
| pastedValues | 6513 | 12 | — | 0110-giac-2.js |
| pasteText | 6527 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6533 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6600 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6609 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6638 | 27 | — | 0110-giac-2.js |
| parseBlock | 6665 | 17 | — | 0110-giac-2.js |
| formPaste | 6682 | 42 | — | 0110-giac-2.js |
| splitTop | 6726 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6737 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6780 | 8 | — | 0110-giac-2.js |
| hasX | 6794 | 1 | — | 0110-giac-2.js |
| hasVar | 6795 | 1 | — | 0110-giac-2.js |
| r6 | 6796 | 1 | — | 0110-giac-2.js |
| eqVars | 6797 | 4 | — | 0110-giac-2.js |
| formGraphable | 6801 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6821 | 11 | — | 0110-giac-2.js |
| around | 6832 | 1 | — | 0110-giac-2.js |
| pairText | 6833 | 1 | — | 0110-giac-2.js |
| formGraph | 6834 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6918 | 11 | — | 0120-giac-3.js |
| plotSystem | 6930 | 15 | — | 0120-giac-3.js |
| matrixRows | 6956 | 15 | — | 0120-giac-3.js |
| graphRoute | 6971 | 32 | — | 0120-giac-3.js |
| graphOf | 7003 | 23 | — | 0120-giac-3.js |
| graphLabel | 7027 | 2 | — | 0120-giac-3.js |
| plottable | 7034 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7043 | 1 | — | 0120-giac-3.js |
| beforeClose | 7045 | 4 | — | 0120-giac-3.js |
| selectBox | 7051 | 17 | — | 0120-giac-3.js |
| firstPart | 7070 | 5 | — | 0120-giac-3.js |
| referenceParts | 7086 | 5 | — | 0120-giac-3.js |
| referenceText | 7091 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7092 | 1 | — | 0120-giac-3.js |
| lineRefs | 7093 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7094 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7116 | 18 | — | 0120-giac-3.js |
| insertText | 7137 | 7 | — | 0120-giac-3.js |
| wrapValue | 7144 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7158 | 7 | — | 0120-giac-3.js |
| roundHowText | 7166 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7172 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7197 | 4 | — | 0120-giac-3.js |
| halfUlp | 7202 | 5 | — | 0120-giac-3.js |
| applyUnc | 7209 | 10 | — | 0120-giac-3.js |
| settlePM | 7223 | 1 | — | 0120-giac-3.js |
| settleUnc | 7228 | 21 | — | 0120-giac-3.js |
| pmRight | 7267 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7268 | 1 | — | 0120-giac-3.js |
| lossKind | 7269 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7284 | 1 | — | 0120-giac-3.js |
| lossFound | 7287 | 17 | — | 0120-giac-3.js |
| settleLoss | 7306 | 31 | — | 0120-giac-3.js |
| lossPreview | 7339 | 6 | — | 0120-giac-3.js |
| decParts | 7347 | 6 | — | 0120-giac-3.js |
| sigDigits | 7354 | 1 | — | 0120-giac-3.js |
| roundSig | 7356 | 12 | — | 0120-giac-3.js |
| decAgree | 7369 | 7 | — | 0120-giac-3.js |
| curPrecision | 7377 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7381 | 1 | — | 0120-giac-3.js |
| ansBack | 7397 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7416 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7419 | 1 | — | 0120-giac-3.js |
| bigTried | 7420 | 1 | — | 0120-giac-3.js |
| hpGet | 7421 | 1 | — | 0120-giac-3.js |
| selUnc | 7425 | 5 | — | 0120-giac-3.js |
| lineUsable | 7431 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7433 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7437 | 5 | — | 0120-giac-3.js |
| refApprox | 7443 | 10 | — | 0120-giac-3.js |
| refineRefs | 7457 | 23 | — | 0120-giac-3.js |
| lineAgain | 7483 | 1 | — | 0120-giac-3.js |
| bigExact | 7484 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7526 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7538 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7544 | 4 | — | 0120-giac-3.js |
| insertResult | 7549 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7587 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7596 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7598 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7604 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7605 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7613 | 1 | — | 0120-giac-3.js |
| renderHistory | 7621 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7660 | 4 | — | 0120-giac-3.js |
| drawOlder | 7664 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7679 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7683 | 12 | — | 0120-giac-3.js |
| historyItem | 7696 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7759 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7785 | 16 | — | 0120-giac-3.js |
| oneItems | 7806 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7807 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7808 | 11 | — | 0120-giac-3.js |
| oneLines | 7819 | 14 | — | 0120-giac-3.js |
| edgeFade | 7835 | 6 | — | 0120-giac-3.js |
| fadeSel | 7845 | 1 | — | 0120-giac-3.js |
| fadesIn | 7846 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7859 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7868 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7894 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7945 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7946 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7954 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 7988 | 89 | — | 0120-giac-3.js |
| functionOfX | 8080 | 8 | — | 0120-giac-3.js |
| outerParens | 8089 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8108 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8167 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8177 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8187 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8200 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8204 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8216 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8227 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8230 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8250 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8256 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8257 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8264 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8291 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8311 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8421 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8463 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8652 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8717 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8749 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8769 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9881 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9893 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9916 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9919 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9923 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9940 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9941 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9953 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9964 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10026 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10065 | 114 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 10180 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10222 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10229 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10230 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10243 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10244 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10245 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10251 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10277 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10285 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10351 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10393 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10402 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10411 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10420 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10430 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10444 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10460 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10465 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10477 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10478 | 1 | — | 0150-a-line-of-the.js |
| quoted | 10479 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10480 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10481 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10485 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10488 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10499 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10500 | 11 | — | 0150-a-line-of-the.js |
| editRefs | 10515 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10529 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10530 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10532 | 30 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10567 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10583 | 15 | — | 0150-a-line-of-the.js |
| isAnsNow | 10601 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10602 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10613 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10626 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10660 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10673 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10813 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10822 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10839 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10848 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10869 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10875 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10896 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10902 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10912 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10927 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10959 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10964 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11003 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11022 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11066 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11133 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11141 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11161 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11166 | 14 | — | 0160-examples.js |
| runStarter | 11180 | 6 | nextOpts | 0160-examples.js |
| useExample | 11328 | 5 | — | 0160-examples.js |
| openExamples | 11333 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11367 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11402 | 7 | — | 0170-catalogs.js |
| catName | 11446 | 1 | — | 0170-catalogs.js |
| openCatalog | 11565 | 73 | — | 0170-catalogs.js |
| catalogRow | 11638 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11671 | 11 | — | 0170-catalogs.js |
| useItem | 11682 | 5 | — | 0170-catalogs.js |
| unitText | 11724 | 5 | — | 0170-catalogs.js |
| loadSugData | 11729 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11736 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11764 | 16 | — | 0170-catalogs.js |
| lookupUnit | 11780 | 15 | — | 0170-catalogs.js |
| unitsIn | 11797 | 14 | — | 0170-catalogs.js |
| unitNote | 11811 | 1 | — | 0170-catalogs.js |
| conversionChips | 11813 | 13 | — | 0170-catalogs.js |
| nameChips | 11828 | 40 | — | 0170-catalogs.js |
| unitCategory | 11869 | 4 | — | 0170-catalogs.js |
| showSuggest | 11873 | 11 | — | 0170-catalogs.js |
| applySuggest | 11885 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 11906 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11946 | 62 | — | 0170-catalogs.js |
| argContext | 12013 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12031 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12066 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12094 | 1 | — | 0180-plot.js |
| topParts | 12096 | 12 | — | 0180-plot.js |
| topEquals | 12109 | 9 | — | 0180-plot.js |
| lineItems | 12121 | 28 | — | 0180-plot.js |
| equal2dKey | 12153 | 1 | — | 0180-plot.js |
| equal2dFor | 12154 | 9 | — | 0180-plot.js |
| plotItems | 12163 | 7 | — | 0180-plot.js |
| boxKind | 12171 | 1 | — | 0180-plot.js |
| tRange | 12173 | 1 | — | 0180-plot.js |
| sampleCurve | 12175 | 27 | — | 0180-plot.js |
| marchCells | 12204 | 48 | — | 0180-plot.js |
| gridAxis | 12252 | 1 | — | 0180-plot.js |
| computeImplicit | 12254 | 45 | — | 0180-plot.js |
| implicitWindow | 12300 | 8 | — | 0180-plot.js |
| shownExpr | 12311 | 1 | — | 0180-plot.js |
| setItems | 12312 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12349 | 1 | — | 0190-sliders.js |
| sliderLetters | 12351 | 13 | — | 0190-sliders.js |
| withSliders | 12365 | 4 | — | 0190-sliders.js |
| sliderOf | 12372 | 9 | — | 0190-sliders.js |
| sliderSet | 12381 | 5 | — | 0190-sliders.js |
| sliderNum | 12387 | 5 | — | 0190-sliders.js |
| sliderValues | 12392 | 5 | — | 0190-sliders.js |
| sliderShown | 12397 | 1 | — | 0190-sliders.js |
| sliderBox | 12400 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12526 | 22 | — | 0190-sliders.js |
| sliderGif | 12550 | 39 | — | 0190-sliders.js |
| frameWithBand | 12590 | 12 | — | 0190-sliders.js |
| closedCurve | 12604 | 6 | — | 0190-sliders.js |
| selfCrossings | 12616 | 35 | — | 0190-sliders.js |
| crossesItself | 12651 | 38 | — | 0190-sliders.js |
| overlapShare | 12692 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12728 | 1 | — | 0190-sliders.js |
| curveValue | 12729 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12743 | 23 | — | 0190-sliders.js |
| computeCurves | 12766 | 9 | — | 0190-sliders.js |
| curvesBox | 12776 | 8 | — | 0190-sliders.js |
| drawCurves | 12784 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12804 | 10 | — | 0190-sliders.js |
| openPlot | 12814 | 174 | — | 0190-sliders.js |
| openPlotWith | 12996 | 30 | — | 0190-sliders.js |
| askEngine | 13032 | 4 | — | 0190-sliders.js |
| numValue | 13040 | 4 | — | 0190-sliders.js |
| exactText | 13045 | 4 | — | 0190-sliders.js |
| applyPending | 13050 | 35 | — | 0190-sliders.js |
| compute | 13085 | 84 | — | 0190-sliders.js |
| autoView | 13169 | 50 | — | 0190-sliders.js |
| ctlRoom | 13220 | 4 | — | 0190-sliders.js |
| withoutRoom | 13225 | 5 | — | 0190-sliders.js |
| gifRoom | 13231 | 5 | — | 0190-sliders.js |
| niceStep | 13236 | 6 | — | 0190-sliders.js |
| engineNum | 13243 | 3 | — | 0190-sliders.js |
| fmt | 13247 | 7 | — | 0190-sliders.js |
| gridValues | 13256 | 8 | — | 0190-sliders.js |
| viewOk | 13265 | 4 | — | 0190-sliders.js |
| draw | 13269 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13380 | 27 | — | 0190-sliders.js |
| shortValue | 13409 | 10 | — | 0190-sliders.js |
| zoom | 13419 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13450 | 134 | — | 0190-sliders.js |
| showPoint | 13584 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13610 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13656 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13657 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13662 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13678 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13682 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13683 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13698 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13724 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13731 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13746 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13787 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13791 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13792 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13794 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13803 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13814 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13825 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13836 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13860 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13873 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13894 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13901 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13908 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13927 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13945 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13947 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13960 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13987 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13989 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13994 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14007 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14015 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14017 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14036 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14059 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14065 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14072 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14091 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14117 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14129 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14142 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14149 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14150 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14152 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14153 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14159 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14176 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14203 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14270 | 56 | — | 0230-area.js |
| syncAreaBox | 14327 | 8 | — | 0230-area.js |
| setAreaOpen | 14337 | 11 | — | 0230-area.js |
| revToggled | 14350 | 11 | — | 0230-area.js |
| revFailed | 14369 | 6 | — | 0230-area.js |
| revLit | 14375 | 1 | — | 0230-area.js |
| revTo3d | 14376 | 25 | — | 0230-area.js |
| revHint | 14403 | 5 | — | 0230-area.js |
| revReady | 14410 | 7 | — | 0230-area.js |
| buildShapes | 14421 | 27 | — | 0230-area.js |
| buildShapes2d | 14448 | 1 | — | 0230-area.js |
| drawShape2d | 14451 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14462 | 19 | — | 0230-area.js |
| areaG | 14481 | 1 | — | 0230-area.js |
| areaTyped | 14485 | 1 | — | 0230-area.js |
| areaPairChanged | 14486 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14553 | 16 | — | 0230-area.js |
| findCrossings | 14571 | 32 | — | 0230-area.js |
| niceNumber | 14605 | 14 | — | 0230-area.js |
| short | 14619 | 1 | — | 0230-area.js |
| numberPart | 14621 | 4 | — | 0230-area.js |
| splitRoots | 14626 | 8 | — | 0230-area.js |
| computeArea | 14637 | 9 | — | 0230-area.js |
| areaKey | 14647 | 4 | — | 0230-area.js |
| showAreaMode | 14651 | 7 | — | 0230-area.js |
| setAreaMode | 14658 | 11 | — | 0230-area.js |
| revealArea | 14670 | 9 | — | 0230-area.js |
| computeAreaOnly | 14680 | 72 | — | 0230-area.js |
| numberPartVec | 14752 | 1 | — | 0230-area.js |
| seriesY | 14755 | 11 | — | 0230-area.js |
| drawArea | 14766 | 88 | — | 0230-area.js |
| fmtK | 14855 | 5 | — | 0230-area.js |
| revState | 14861 | 4 | — | 0230-area.js |
| revUndoable | 14865 | 12 | — | 0230-area.js |
| revRestore | 14877 | 7 | — | 0230-area.js |
| revOpen | 14885 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14904 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14905 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14907 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14910 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14919 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14922 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14934 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14968 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14975 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14983 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15003 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15013 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15017 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15072 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15074 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15212 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15239 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15318 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15460 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15492 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15505 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15521 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15522 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15524 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15536 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15549 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15556 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15560 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15571 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15777 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15794 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15960 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15978 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15981 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16005 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16025 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16032 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16057 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16070 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16136 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16249 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16284 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16297 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16326 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16348 | 1 | — | 0260-volume.js |
| shapeTo3d | 16350 | 7 | — | 0260-volume.js |
| buildVolume3d | 16357 | 141 | — | 0260-volume.js |
| volumeAuto | 16500 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16512 | 5 | — | 0260-volume.js |
| drawSphere | 16519 | 25 | — | 0260-volume.js |
| clearVolume | 16545 | 8 | — | 0260-volume.js |
| setVolumeShade | 16555 | 14 | — | 0260-volume.js |
| solidNow | 16577 | 7 | — | 0260-volume.js |
| showSolidValues | 16584 | 17 | — | 0260-volume.js |
| solidRefresh | 16602 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16607 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16614 | 30 | — | 0260-volume.js |
| volumeSetup | 16645 | 10 | — | 0260-volume.js |
| realRegion | 16665 | 9 | — | 0260-volume.js |
| findRealRegion | 16674 | 58 | — | 0260-volume.js |
| signChanges | 16733 | 9 | — | 0260-volume.js |
| polar | 16742 | 1 | — | 0260-volume.js |
| regionExpr | 16745 | 6 | — | 0260-volume.js |
| regionNumeric | 16753 | 10 | — | 0260-volume.js |
| regionDigits | 16764 | 1 | — | 0260-volume.js |
| regionExact | 16770 | 1 | — | 0260-volume.js |
| regionIntegral | 16773 | 9 | — | 0260-volume.js |
| aboutValue | 16783 | 1 | — | 0260-volume.js |
| computeVolume | 16786 | 32 | — | 0260-volume.js |
| encOffer | 16821 | 9 | — | 0260-volume.js |
| computeSurface | 16832 | 64 | — | 0260-volume.js |
| encD | 16919 | 1 | — | 0260-volume.js |
| encGrid | 16921 | 5 | — | 0260-volume.js |
| encParts | 16927 | 22 | — | 0260-volume.js |
| encEdge | 16951 | 14 | — | 0260-volume.js |
| nearSimples | 16966 | 12 | — | 0260-volume.js |
| nearSimple | 16978 | 1 | — | 0260-volume.js |
| shiftSq | 16980 | 1 | — | 0260-volume.js |
| encValues | 16982 | 1 | — | 0260-volume.js |
| encRound | 16984 | 39 | — | 0260-volume.js |
| encRect | 17025 | 33 | — | 0260-volume.js |
| encSum | 17060 | 28 | — | 0260-volume.js |
| encNumeric | 17090 | 6 | — | 0260-volume.js |
| encText | 17097 | 12 | — | 0260-volume.js |
| encExpr | 17111 | 13 | — | 0260-volume.js |
| encIntegral | 17126 | 20 | — | 0260-volume.js |
| encRegion | 17149 | 34 | — | 0260-volume.js |
| computeEnclosed | 17184 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17273 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17274 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17288 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17305 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17307 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17406 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17478 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17495 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17495 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17497 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17504 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17519 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17527 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17533 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17567 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17577 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17588 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17672 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17678 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17696 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17769 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17771 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17780 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17805 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17836 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17902 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17922 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17935 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17946 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17947 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17953 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18003 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18004 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18010 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18034 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18043 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18074 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18081 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18084 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18091 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18109 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18113 | 13 | — | 0290-3d-plot-1.js |
| viridis | 18128 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18133 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18134 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 18309 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18322 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18372 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18380 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18396 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18430 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18448 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18449 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18456 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18462 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18474 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18479 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18494 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18513 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18534 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18584 | 10 | — | 0290-3d-plot-1.js |
| labText | 18595 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18598 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18599 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18610 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18625 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18630 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18649 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18664 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18693 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18695 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18697 | 1 | — | 0290-3d-plot-1.js |
| digits | 18699 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18709 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18713 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18720 | 29 | — | 0290-3d-plot-1.js |
| digText | 18750 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18759 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18761 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18763 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18767 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18779 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18859 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18868 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18884 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18891 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 19055 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19082 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19111 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19132 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19144 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19157 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19170 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19230 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19233 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19262 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19340 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19371 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19413 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19459 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19466 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19472 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19481 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19486 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19492 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19493 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19494 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19498 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19499 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19500 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19508 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19560 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19584 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19641 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19671 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19702 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19726 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19733 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19788 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19795 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20006 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20025 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20068 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20071 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20072 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20074 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20078 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20084 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20199 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20247 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20267 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20402 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20415 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20472 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20593 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20758 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20801 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21001 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21022 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21024 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21035 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21054 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21085 | 1 | — | 0310-3d-plot-3.js |
| pp | 21087 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21090 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21097 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21107 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21114 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21152 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21192 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21200 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21207 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21237 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21239 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21246 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21263 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21277 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21352 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21467 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21537 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21566 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21619 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21644 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21703 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21715 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21967 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21971 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22754 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22767 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22788 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22819 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23039 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23040 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23042 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23051 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23052 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23054 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23057 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23058 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23064 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23075 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23076 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23089 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23122 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23134 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23154 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23177 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23201 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23222 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23237 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23257 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23282 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23292 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23315 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23344 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23866 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23872 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23874 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 23893 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23951 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 23955 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 23961 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23969 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23981 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24181 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24184 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24187 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24188 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24189 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24215 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24222 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24234 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24243 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24263 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24286 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24292 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24296 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24315 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24353 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24397 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24431 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24433 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24434 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24440 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24442 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24454 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24467 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24479 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24490 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24509 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24522 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24544 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24551 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24563 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24568 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24613 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24641 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24656 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24693 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24761 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24970 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24995 | 14 | — | 0380-user-definitions.js |
| noteNames | 25010 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25026 | 26 | — | 0380-user-definitions.js |
| renameDef | 25056 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25065 | 1 | — | 0380-user-definitions.js |
| openDefs | 25066 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25213 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25221 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25239 | 9 | — | 0390-exchange-rates.js |
| openRates | 25248 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25282 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25292 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25293 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25302 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25313 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25323 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25367 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25387 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25398 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25411 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25424 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25425 | 30 | selSeq | 0400-history-search-selection.js |
| selKey | 25460 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25461 | 13 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25475 | 18 | — | 0400-history-search-selection.js |
| answerNumber | 25496 | 17 | — | 0400-history-search-selection.js |
| valueNumber | 25514 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 25521 | 12 | — | 0400-history-search-selection.js |
| selMore | 25533 | 69 | — | 0400-history-search-selection.js |
| numbersTo | 25603 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25608 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25619 | 5 | — | 0400-history-search-selection.js |
| tableAnswer | 25624 | 14 | — | 0400-history-search-selection.js |
| tableExpr | 25641 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 25650 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25675 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25700 | 12 | — | 0410-memory-keys.js |
| showMemory | 25712 | 4 | — | 0410-memory-keys.js |
| memOp | 25716 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25769 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25786 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25796 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25802 | 5 | — | 0420-what-is-new.js |
| closeNews | 25809 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25810 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25855 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25878 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25879 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25882 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25893 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25895 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25924 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25934 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25939 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25948 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25998 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26000 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26016 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26025 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26033 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26050 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26072 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26090 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26099 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26116 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26119 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26125 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26134 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26144 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26155 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26178 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26199 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26200 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26214 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26220 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26226 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26241 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26345 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26352 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26380 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26386 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26395 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26402 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26411 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26416 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26421 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26422 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26423 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26432 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26437 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26448 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26455 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26479 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26482 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26499 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26530 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26537 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26540 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26543 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26547 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26558 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26577 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26792 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26810 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26812 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26820 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26823 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26832 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26839 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26846 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26874 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26875 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26879 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26891 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26905 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26967 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27000 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27089 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27102 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27135 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27198 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27200 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27236 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27243 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27245 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27246 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27248 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27248 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27249 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27251 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27253 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27254 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27257 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27261 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27261 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27263 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27264 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27265 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27267 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27269 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27282 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27288 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27291 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27292 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27296 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27357 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27367 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27377 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27480 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27555 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27605 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27678 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27718 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27723 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27729 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27787 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27794 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27796 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27816 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27817 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27818 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27820 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27823 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27824 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27870 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27885 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27889 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27895 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27901 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27947 | 1 | — | 0450-conversion.js |
| fuelFrom | 27948 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27951 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27970 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27972 | 5 | — | 0460-statistics-1.js |
| statNum | 27978 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27993 | 5 | — | 0460-statistics-1.js |
| statVal | 28002 | 4 | — | 0460-statistics-1.js |
| statPlain | 28013 | 16 | — | 0460-statistics-1.js |
| statTextTo | 28034 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28046 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28057 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28070 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28077 | 4 | — | 0460-statistics-1.js |
| statMedian | 28087 | 1 | — | 0460-statistics-1.js |
| statSum | 28091 | 5 | — | 0460-statistics-1.js |
| statOne | 28097 | 17 | — | 0460-statistics-1.js |
| allSame | 28117 | 1 | — | 0460-statistics-1.js |
| statLine | 28120 | 17 | — | 0460-statistics-1.js |
| statR2 | 28139 | 10 | — | 0460-statistics-1.js |
| statModels | 28150 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28269 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28279 | 14 | — | 0460-statistics-1.js |
| slipKey | 28321 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28323 | 155 | — | 0460-statistics-1.js |
| importDecode | 28493 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28510 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28531 | 7 | — | 0460-statistics-1.js |
| importParse | 28539 | 33 | — | 0460-statistics-1.js |
| importFailText | 28572 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28583 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28598 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28673 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28697 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28703 | 2 | — | 0460-statistics-1.js |
| noteWord | 28706 | 1 | — | 0460-statistics-1.js |
| noteUses | 28708 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28717 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29368 | 9 | — | 0460-statistics-1.js |
| DISTS | 29378 | 7 | — | 0460-statistics-1.js |
| distCheck | 29387 | 7 | — | 0460-statistics-1.js |
| distPdf | 29395 | 14 | — | 0460-statistics-1.js |
| distMoments | 29427 | 7 | — | 0470-statistics-2.js |
| distRange | 29434 | 8 | — | 0470-statistics-2.js |
| distExpr | 29448 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29465 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29508 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29536 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29552 | 8 | — | 0470-statistics-2.js |
| tickNum | 29560 | 1 | — | 0470-statistics-2.js |
| binStep | 29564 | 10 | — | 0470-statistics-2.js |
| statPoly | 29575 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29596 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29598 | 1 | — | 0470-statistics-2.js |
| statsNow | 29604 | 1 | — | 0470-statistics-2.js |
| statsWith | 29608 | 6 | — | 0470-statistics-2.js |
| openStatsTool | 29614 | 709 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30323 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30686 | 1 | — | 0480-tools-1.js |
| toolMatches | 30687 | 6 | — | 0480-tools-1.js |
| toolTexts | 30698 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30711 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30720 | 4 | — | 0480-tools-1.js |
| toolMoment | 30729 | 1 | — | 0480-tools-1.js |
| toolCopy | 30730 | 1 | — | 0480-tools-1.js |
| toolKeep | 30731 | 1 | — | 0480-tools-1.js |
| toolMemo | 30733 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30734 | 1 | — | 0480-tools-1.js |
| itApi | 30735 | 8 | — | 0480-tools-1.js |
| loadCAD | 30744 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30750 | 4 | — | 0480-tools-1.js |
| cadApi | 30754 | 12 | — | 0480-tools-1.js |
| openCAD | 30766 | 4 | — | 0480-tools-1.js |
| pickCad | 30772 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 30797 | 8 | — | 0480-tools-1.js |
| cadArrived | 30805 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30832 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30835 | 4 | — | 0480-tools-1.js |
| arApi | 30841 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30848 | 3 | — | 0480-tools-1.js |
| loadTech | 30854 | 4 | — | 0480-tools-1.js |
| jsonOf | 30858 | 1 | — | 0480-tools-1.js |
| techApi | 30859 | 23 | — | 0480-tools-1.js |
| openTech | 30882 | 3 | — | 0480-tools-1.js |
| addToolLine | 30887 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 30900 | 1 | — | 0480-tools-1.js |
| itKindOf | 30905 | 15 | — | 0480-tools-1.js |
| itWork | 30920 | 4 | — | 0480-tools-1.js |
| itPreview | 30925 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 30934 | 6 | — | 0480-tools-1.js |
| updateItBand | 30943 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30959 | 3 | — | 0480-tools-1.js |
| useTool | 30962 | 11 | — | 0480-tools-1.js |
| toolRow | 30973 | 5 | — | 0480-tools-1.js |
| openTools | 30978 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31021 | 2 | — | 0480-tools-1.js |
| PV | 31024 | 23 | — | 0480-tools-1.js |
| PHYS | 31049 | 144 | — | 0480-tools-1.js |
| sigDigits | 31194 | 8 | — | 0480-tools-1.js |
| sigRound | 31204 | 13 | — | 0480-tools-1.js |
| unitShow | 31218 | 1 | — | 0480-tools-1.js |
| supNum | 31219 | 1 | — | 0480-tools-1.js |
| unitDim | 31222 | 8 | — | 0480-tools-1.js |
| physValue | 31232 | 11 | — | 0480-tools-1.js |
| physParse | 31244 | 6 | — | 0480-tools-1.js |
| physSolve | 31251 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31291 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31488 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31489 | 1 | — | 0480-tools-1.js |
| prRng | 31492 | 5 | — | 0480-tools-1.js |
| prGcd | 31497 | 1 | — | 0480-tools-1.js |
| prQ | 31498 | 1 | — | 0480-tools-1.js |
| prQtext | 31499 | 1 | — | 0480-tools-1.js |
| prPoly | 31502 | 9 | — | 0480-tools-1.js |
| prMake | 31512 | 75 | — | 0480-tools-1.js |
| prSteps | 31588 | 1 | — | 0480-tools-1.js |
| prAsk | 31589 | 6 | — | 0480-tools-1.js |
| prAnswer | 31596 | 8 | — | 0480-tools-1.js |
| prParts | 31605 | 7 | — | 0480-tools-1.js |
| prJudge | 31613 | 23 | — | 0480-tools-1.js |
| prHint | 31637 | 11 | — | 0480-tools-1.js |
| prRedo | 31648 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31649 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31650 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31654 | 2 | — | 0480-tools-1.js |
| prIsIT | 31656 | 1 | — | 0480-tools-1.js |
| prSub | 31657 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31658 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31659 | 76 | — | 0480-tools-1.js |
| prAskIT | 31735 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31761 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 31773 | 18 | — | 0480-tools-1.js |
| prHintIT | 31792 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31820 | 32 | — | 0480-tools-1.js |
| itGoName | 31968 | 6 | — | 0490-tools-2.js |
| itGo | 31974 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31979 | 23 | — | 0490-tools-2.js |
| openITIndex | 32002 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32016 | 13 | — | 0490-tools-2.js |
| prPrint | 32029 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32039 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32149 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32233 | 1 | — | 0490-tools-2.js |
| cardOf | 32242 | 1 | — | 0490-tools-2.js |
| levelName | 32243 | 1 | — | 0490-tools-2.js |
| openLearn | 32244 | 30 | — | 0490-tools-2.js |
| cardGraph | 32275 | 34 | — | 0490-tools-2.js |
| cardExample | 32312 | 18 | — | 0490-tools-2.js |
| cardSection | 32330 | 1 | — | 0490-tools-2.js |
| symLearned | 32347 | 1 | — | 0490-tools-2.js |
| symDictInto | 32348 | 26 | — | 0490-tools-2.js |
| symExample | 32376 | 5 | — | 0490-tools-2.js |
| symSlider | 32382 | 25 | — | 0490-tools-2.js |
| openSymCard | 32408 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32435 | 33 | — | 0490-tools-2.js |
| openCard | 32469 | 34 | — | 0490-tools-2.js |
| autoArgs | 32504 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32514 | 27 | — | 0490-tools-2.js |
| keyWhere | 32545 | 8 | — | 0490-tools-2.js |
| howShown | 32553 | 1 | — | 0490-tools-2.js |
| howGo | 32554 | 1 | — | 0490-tools-2.js |
| howRow | 32555 | 9 | — | 0490-tools-2.js |
| cardForLine | 32565 | 24 | — | 0490-tools-2.js |
| cardKeys | 32590 | 1 | — | 0490-tools-2.js |
| cardHow | 32595 | 7 | — | 0490-tools-2.js |
| lsE | 32603 | 1 | — | 0490-tools-2.js |
| lsS | 32604 | 1 | — | 0490-tools-2.js |
| lessonFill | 32615 | 10 | — | 0490-tools-2.js |
| prHow | 32626 | 1 | — | 0490-tools-2.js |
| unitSheet | 32629 | 10 | — | 0490-tools-2.js |
| newestLine | 32642 | 1 | — | 0490-tools-2.js |
| openToolId | 32643 | 1 | — | 0490-tools-2.js |
| open3dTry | 32644 | 7 | — | 0490-tools-2.js |
| needLine | 32651 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32652 | 36 | — | 0490-tools-2.js |
| openAppCard | 32688 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32707 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32712 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32720 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 32732 | 8 | — | 0500-lists.js |
| openLists | 32740 | 6 | — | 0500-lists.js |
| recalcWithDigits | 32750 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 32809 | 2 | — | 0510-result-actions.js |
| copyActs | 32811 | 1 | — | 0510-result-actions.js |
| valueSheet | 32812 | 6 | — | 0510-result-actions.js |
| resultSheet | 32820 | 12 | — | 0510-result-actions.js |
| shownToEngine | 32834 | 7 | — | 0510-result-actions.js |
| keepResult | 32846 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33013 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33215 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33248 | 10 | — | 0520-settings.js |
| fitBar | 33262 | 8 | — | 0520-settings.js |
| setPrecisionNow | 33273 | 10 | — | 0520-settings.js |
| precisionSheet | 33284 | 14 | — | 0520-settings.js |
| cycle | 33298 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33324 | 5 | — | 0530-about.js |
| shareApp | 33330 | 6 | — | 0530-about.js |
| sendFeedback | 33338 | 9 | — | 0530-about.js |
| openAbout | 33347 | 51 | — | 0530-about.js |
| loadLicenses | 33399 | 10 | — | 0530-about.js |
| openLicenses | 33409 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33439 | 1 | — | 0540-pro.js |
| proPrompt | 33445 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33482 | 5 | — | 0540-pro.js |
| openTerms | 33490 | 1 | — | 0540-pro.js |
| cautionLine | 33496 | 4 | — | 0540-pro.js |
| joinSentences | 33501 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33506 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33518 | 1 | — | 0540-pro.js |
| PRO_LINE | 33520 | 24 | — | 0540-pro.js |
| PRO_INFO | 33545 | 32 | — | 0540-pro.js |
| proFeatures | 33581 | 7 | — | 0540-pro.js |
| proIco | 33611 | 6 | — | 0540-pro.js |
| freeFeatures | 33618 | 6 | — | 0540-pro.js |
| openPro | 33624 | 7 | — | 0540-pro.js |
| proStrip | 33635 | 18 | — | 0540-pro.js |
| fillPro | 33653 | 78 | — | 0540-pro.js |
| buyPro | 33731 | 4 | — | 0540-pro.js |
| restorePro | 33735 | 5 | — | 0540-pro.js |
| proChanged | 33741 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 33757 | 30 | — | 0550-export.js |
| plainNumber | 33792 | 10 | — | 0550-export.js |
| clearHistImport | 33810 | 4 | histImport | 0550-export.js |
| importHistory | 33814 | 6 | histImport | 0550-export.js |
| csvContext | 33835 | 6 | — | 0550-export.js |
| readContext | 33841 | 13 | — | 0550-export.js |
| mapSnapshot | 33854 | 1 | — | 0550-export.js |
| fitFormOk | 33859 | 1 | — | 0550-export.js |
| histArith | 33865 | 28 | — | 0550-export.js |
| histValueOk | 33893 | 1 | — | 0550-export.js |
| histDec | 33901 | 1 | — | 0550-export.js |
| histKindCell | 33909 | 1 | — | 0550-export.js |
| histValueCell | 33916 | 1 | — | 0550-export.js |
| histSolFits | 33919 | 9 | — | 0550-export.js |
| histValueFits | 33931 | 21 | — | 0550-export.js |
| histToolFromFile | 33956 | 15 | — | 0550-export.js |
| histKeyExpr | 33972 | 1 | — | 0550-export.js |
| histFromComma | 33974 | 7 | — | 0550-export.js |
| histFromFile | 33985 | 6 | — | 0550-export.js |
| histExprFromFile | 33994 | 4 | — | 0550-export.js |
| histMinute | 34000 | 1 | — | 0550-export.js |
| histFileSame | 34013 | 24 | — | 0550-export.js |
| histAnswerKey | 34040 | 6 | — | 0550-export.js |
| histSameLine | 34046 | 13 | — | 0550-export.js |
| histMergeOk | 34062 | 1 | — | 0550-export.js |
| renumberRead | 34067 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34082 | 6 | — | 0550-export.js |
| parseHistoryFile | 34089 | 91 | — | 0550-export.js |
| histLoss | 34193 | 1 | — | 0550-export.js |
| histCsvKey | 34194 | 1 | — | 0550-export.js |
| readHistoryFile | 34203 | 85 | histPinned | 0550-export.js |
| historyFileText | 34292 | 1 | — | 0550-export.js |
| exportHistory | 34295 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34326 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34331 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34339 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34349 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34355 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34364 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34382 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34412 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34435 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34442 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34477 | 7 | — | 0570-back-pause.js |
| resetKeys | 34488 | 20 | — | 0570-back-pause.js |
| resetSheet | 34508 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34533 | 12 | — | 0570-back-pause.js |
| undoReady | 34547 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34551 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34553 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34556 | 7 | — | 0570-back-pause.js |
| resetAll | 34563 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34593 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34599 | 10 | — | 0570-back-pause.js |
| resetUndo | 34609 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34669 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34678 | 9 | — | 0570-back-pause.js |
| plainObj | 34687 | 1 | — | 0570-back-pause.js |
| nameOk | 34689 | 1 | — | 0570-back-pause.js |
| textOk | 34690 | 1 | — | 0570-back-pause.js |
| defVarOk | 34691 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34692 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34695 | 2 | — | 0570-back-pause.js |
| backupValue | 34698 | 51 | — | 0570-back-pause.js |
| backupCheck | 34752 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 34801 | 4 | — | 0570-back-pause.js |
| utf8Size | 34826 | 10 | — | 0570-back-pause.js |
| megabytes | 34836 | 1 | — | 0570-back-pause.js |
| groupedInt | 34837 | 1 | — | 0570-back-pause.js |
| backupOver | 34839 | 35 | — | 0570-back-pause.js |
| backupData | 34875 | 23 | — | 0570-back-pause.js |
| backupExport | 34898 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 34935 | 12 | — | 0570-back-pause.js |
| backupImportPick | 34949 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 34967 | 13 | — | 0570-back-pause.js |
| backupArrived | 34981 | 7 | — | 0570-back-pause.js |
| backupSheet | 34989 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35019 | 12 | — | 0570-back-pause.js |
| backupApply | 35031 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35079 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35080 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35113 | 3 | — | 0580-boot.js |
| activeSkin | 35116 | 1 | — | 0580-boot.js |
| skinFace | 35118 | 6 | — | 0580-boot.js |
| openSettingAt | 35125 | 8 | — | 0580-boot.js |
| openThemes | 35134 | 5 | — | 0580-boot.js |
| closeSkinTip | 35144 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35145 | 21 | skinTip | 0580-boot.js |
| tellBars | 35169 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35179 | 7 | — | 0580-boot.js |
| addKeyHint | 35187 | 4 | — | 0580-boot.js |
| syncKeyHints | 35191 | 6 | — | 0580-boot.js |
| fitKeyHints | 35199 | 13 | — | 0580-boot.js |
| applyTheme | 35213 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35244 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35268 | 20 | — | 0580-boot.js |
| chooseLanguage | 35291 | 5 | — | 0580-boot.js |
| langAutoLabel | 35297 | 5 | — | 0580-boot.js |
| langAutoNote | 35302 | 1 | — | 0580-boot.js |
| setLanguage | 35303 | 25 | — | 0580-boot.js |
| boot | 35352 | 28 | — | 0580-boot.js |
| startupMark | 35385 | 8 | — | 0580-boot.js |
| startEngine | 35393 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
